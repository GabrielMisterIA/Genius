import hecLogo from "@/assets/school-logos/hec.svg";
import essecLogo from "@/assets/school-logos/essec.svg";
import escpLogo from "@/assets/school-logos/ieseg.png";
import emlyonLogo from "@/assets/school-logos/emlyon.svg";
import edhecLogo from "@/assets/school-logos/edhec.svg";
import skemaLogo from "@/assets/school-logos/skema.svg";
import neomaLogo from "@/assets/school-logos/neoma.svg";

const PartnersSection = () => {
  const partners = [
    { name: "HEC Paris", logo: hecLogo },
    { name: "ESSEC Business School", logo: essecLogo },
    { name: "IESEG", logo: escpLogo },
    { name: "EM Lyon", logo: emlyonLogo },
    { name: "EDHEC Business School", logo: edhecLogo },
    { name: "SKEMA Business School", logo: skemaLogo },
    { name: "NEOMA Business School", logo: neomaLogo },
  ];

  return (
    <section className="py-16 border-t border-border">
      <div className="container mx-auto px-6">
        <h3 className="text-center text-sm font-semibold text-muted-foreground mb-12 uppercase tracking-wider">
          Ecoles partenaires
        </h3>
        
        {/* Scrolling Partners */}
        <div className="relative overflow-hidden">
          <div className="flex gap-12 animate-scroll">
            {[...partners, ...partners].map((partner, index) => (
              <div 
                key={index}
                className="flex-shrink-0 flex items-center justify-center min-w-[160px] h-20 px-6 bg-card/50 rounded-lg border border-border hover:border-primary transition-all duration-300 hover:shadow-lg hover:scale-105"
              >
                <img 
                  src={partner.logo} 
                  alt={partner.name}
                  className="max-w-full max-h-full object-contain filter hover:brightness-110 transition-all duration-300"
                  title={partner.name}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default PartnersSection;
