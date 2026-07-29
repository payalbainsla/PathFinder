import Navbar from "../components/common/Navbar";
import HeroSection from "../components/landing/HeroSection";
import FeaturesSection from "../components/landing/FeaturesSection";
import HowItsWork from "../components/landing/HowItsWork";
import FinalCTASection from "../components/landing/FinalCTASection";
import Footer from "../components/common/Footer";

function Homepage() {
  return (
    <div>
      <Navbar />
       <HeroSection />
      <FeaturesSection />
      <HowItsWork />
      <FinalCTASection />
      <Footer />
    </div>
  );
}

export default Homepage;