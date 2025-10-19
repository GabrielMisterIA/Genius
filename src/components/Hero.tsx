import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import heroImage from "@/assets/1730134298960.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden">
      {/* Gradient Background Effects */}
      <div className="absolute inset-0 bg-[var(--gradient-hero)] opacity-50"></div>
      <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[150px]"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[150px]"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <Badge className="bg-secondary/90 text-secondary-foreground border-0 px-6 py-2 text-sm font-bold rounded-full">
              GENIUS GLOBAL
            </Badge>
            
            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
              La fédération{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-foreground">phare</span>
                <span className="absolute inset-0 bg-accent rounded-lg -rotate-1"></span>
              </span>{" "}
              des étudiants entrepreneurs
            </h1>
            
            <p className="text-xl text-primary font-semibold max-w-lg">
              Depuis 10 ans, nous mettons en relation les étudiants entrepreneurs avec des acteurs de l'écosystème français
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <Button variant="default" size="lg" asChild>
                <a href="/nos-antennes">DÉCOUVRIR NOS ANTENNES</a>
              </Button>
            </div>
          </div>

          {/* Right Card - Floating */}
          <div className="relative lg:block hidden animate-float">
            <div className="bg-gradient-to-b from-primary to-primary/80 rounded-3xl p-1 shadow-[var(--shadow-glow)]">
              <div className="bg-card rounded-3xl overflow-hidden">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-b from-primary/30 to-transparent z-10"></div>
                  <img 
                    src={heroImage} 
                    alt="Formation RH" 
                    className="w-full h-[500px] object-cover"
                  />
                  
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
