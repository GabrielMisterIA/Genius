import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PartnersSection from "@/components/PartnersSection";
import FormationsSection from "@/components/FormationsSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <PartnersSection />
      <FormationsSection />
    </div>
  );
};

export default Index;
