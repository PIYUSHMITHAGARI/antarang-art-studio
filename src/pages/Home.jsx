
import SEO from '../components/SEO';
import HeroSection from '../components/home/HeroSection';
import ExhibitionSlider from '../components/home/ExhibitionSlider';
import ServicesSection from '../components/home/ServicesSection';

import '../styles/Home.css';

function Home() {
  return (
    <>
      <SEO
        title="Antarang Art Studio | Art Academy & Classes in Virar"
        description="Explore Antarang Art Studio in Virar, offering drawing, painting, singing, tabla, creative art classes and workshops."
        path="/"
      />
      <HeroSection />
      <ExhibitionSlider />
      <ServicesSection />
    </>
  );
}

export default Home;
