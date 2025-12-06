import { Button } from "@/components/ui/button";
import ecolesImage from "@/assets/school-logos/écoles.png";

const PartnersSection = () => {
  return (
    <section className="relative" style={{
      paddingTop: '40px',
      paddingBottom: '80px',
      backgroundColor: '#F5F7FB'
    }}>
      <div className="container mx-auto px-6">
        {/* Titre */}
        <h2 className="text-center mb-4" style={{
          fontSize: '30px',
          fontWeight: 600,
          color: '#111827',
          marginBottom: '16px'
        }}>
          Nos écoles partenaires
        </h2>
        
        {/* Sous-texte */}
        <p className="text-center mb-12" style={{
          fontSize: '16px',
          color: '#4B5563',
          marginBottom: '48px'
        }}>
          Présente dans les plus grandes écoles de commerce, d'ingénieurs et de design en France.
        </p>
        
        {/* Image unique avec toutes les écoles */}
        <div className="mb-12 flex justify-center" style={{ marginBottom: '48px' }}>
          <div 
            className="bg-white rounded-2xl flex items-center justify-center border"
            style={{
              borderRadius: '16px',
              border: '1px solid #E5E7EB',
              boxShadow: '0 4px 12px rgba(15, 23, 42, 0.03)',
              padding: '32px',
              maxWidth: '100%'
            }}
          >
            <img 
              src={ecolesImage} 
              alt="Nos écoles partenaires"
              className="w-full h-auto object-contain"
              style={{
                maxWidth: '100%',
                height: 'auto'
              }}
            />
          </div>
        </div>

        {/* CTA final */}
        <div className="text-center">
          <p className="mb-4" style={{
            fontSize: '16px',
            color: '#4B5563',
            marginBottom: '16px'
          }}>
            Vous souhaitez devenir école partenaire ?
          </p>
          <Button 
            variant="outline" 
            asChild
            className="border-[#0F3BAA] text-[#0F3BAA] hover:bg-[#0F3BAA] hover:text-white"
          >
            <a href="/nous-contacter">Nous contacter</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
