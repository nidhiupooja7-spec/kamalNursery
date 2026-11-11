
import HeroSection from "../components/home/HeroSection";
import AboutSection from "../components/home/AboutSection";
import ServicesSection from "../components/home/ServicesSection";
import StatsStrip from "../components/home/StatsStrip";
import FeaturedPlants from "../components/home/FeaturedPlants";
import WhyChooseUs from "../components/home/WhyChooseUs";
import ContactSection from "../components/home/ContactSection";

const Home = () => {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <StatsStrip />
      <FeaturedPlants />
      <WhyChooseUs />
      <ContactSection />
    </main>
  );
};

export default Home;
