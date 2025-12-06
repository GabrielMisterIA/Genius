import { Button } from "@/components/ui/button";
import heroImage from "@/assets/1730134298960.jpg";

const Hero = () => {
  return (
    <section className="relative overflow-hidden" style={{ 
      minHeight: '600px', 
      paddingTop: '152px', 
      paddingBottom: '80px',
      background: 'linear-gradient(135deg, #022A75 0%, #0C4ECF 100%)'
    }}>
      {/* Gradient radial effect */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-blue-900/20" style={{
        background: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)'
      }}></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Left Content - 55-60% */}
          <div className="space-y-6" style={{ maxWidth: '600px' }}>
            {/* Badge pill */}
            <div className="inline-block px-5 py-2 rounded-full bg-white/90 text-[#0F3BAA] text-xs font-semibold tracking-wide" style={{ 
              fontSize: '12px',
              letterSpacing: '0.5px'
            }}>
              GENIUS GLOBAL
            </div>
            
            {/* Title */}
            <h1 className="text-white font-bold leading-tight" style={{ 
              fontSize: '44px',
              fontWeight: 700,
              maxWidth: '550px'
            }}>
              La fédération leader des étudiants entrepreneurs
            </h1>
            
            {/* Subtitle */}
            <p className="text-white/85 leading-relaxed" style={{ 
              fontSize: '17px',
              lineHeight: 1.6
            }}>
              Depuis 10 ans, nous mettons en relation les étudiants entrepreneurs avec des acteurs de l'écosystème français
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button 
                variant="default" 
                size="lg" 
                asChild
                className="bg-white text-[#0F3BAA] hover:bg-white/90 rounded-full px-6 py-3 font-semibold"
                style={{ 
                  borderRadius: '9999px',
                  paddingTop: '14px',
                  paddingBottom: '14px',
                  paddingLeft: '24px',
                  paddingRight: '24px'
                }}
              >
                <a href="/nos-antennes">Découvrir nos antennes</a>
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                asChild
                className="border-white/40 text-white hover:bg-white/10 rounded-full px-6 py-3 font-semibold"
                style={{ 
                  borderRadius: '9999px',
                  paddingTop: '14px',
                  paddingBottom: '14px',
                  paddingLeft: '24px',
                  paddingRight: '24px'
                }}
              >
                <a href="/nous-contacter">Nous contacter</a>
              </Button>
            </div>
          </div>

          {/* Right Image - 40-45% */}
          <div className="relative lg:block hidden">
            <div 
              className="rounded-3xl overflow-hidden"
              style={{
                borderRadius: '24px',
                boxShadow: '0 20px 50px rgba(0,0,0,0.25)',
                maxHeight: '450px'
              }}
            >
              <img 
                src={heroImage} 
                alt="Équipe Genius Global" 
                className="w-full h-full object-cover"
                style={{ maxHeight: '450px' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
