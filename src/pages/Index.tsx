import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FormationsSection from "@/components/FormationsSection";
import PartnersSection from "@/components/PartnersSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen" style={{backgroundColor: '#01237d'}}>
      <Navbar />
      <Hero />
      <FormationsSection />
      <PartnersSection />
      <Footer />
    </div>
  );
};

export default Index;
