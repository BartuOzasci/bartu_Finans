import Navbar from "./components/navbar/Navbar";
import HomeHero from "./components/homeHero/HomeHero";
import IpoContainer from "./components/ipoCalculator/IpoContainer";
import InvestmentCalculator from "./components/investmentCalculator/InvestmentCalculator";
import PortfolioChart from "./components/portfolioChart/PortfolioChart";
import CurrencySection from "./components/currencySection/CurrencySection";
import Footer from "./components/footer/Footer";

function App() {
  // Responsive section stilleri
  const sectionStyle = {
    minHeight: "100vh",
    padding: "80px 20px 40px",
    borderBottom: "1px solid #333",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "2rem",
  };

  return (
    <div>
      <Navbar />

      {/* Bölümler - Navbar'daki ID'lerle eşleşmeli */}
      <HomeHero />
      <IpoContainer />
      <section id="calculator" style={sectionStyle}>
        <InvestmentCalculator />
      </section>
      <section
        id="charts"
        style={{
          ...sectionStyle,
          padding: 0,
          background: "#0f172a",
          display: "block",
        }}
      >
        <PortfolioChart />
      </section>
      <section
        id="currency"
        style={{
          ...sectionStyle,
          padding: 0,
          background: "#0f172a",
          display: "block",
        }}
      >
        <CurrencySection />
      </section>
      <Footer />
    </div>
  );
}

export default App;
