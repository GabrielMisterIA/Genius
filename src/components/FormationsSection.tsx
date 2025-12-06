import { Users, GraduationCap, Network } from "lucide-react";

const FormationsSection = () => {
  return (
    <section id="genius" className="relative" style={{
      paddingTop: '80px',
      paddingBottom: '80px',
      background: 'linear-gradient(180deg, #FFFFFF 0%, #F5F7FB 100%)'
    }}>
      <div className="container mx-auto px-6 relative z-10">
        {/* Section "Genius Global, fédération nationale" */}
        <div className="text-center mb-20" style={{ marginBottom: '80px' }}>
          {/* Badge "QUI SOMMES-NOUS" */}
          <div className="inline-block mb-6" style={{ marginBottom: '24px' }}>
            <div 
              className="px-5 py-2 rounded-full font-semibold uppercase tracking-wide"
              style={{
                backgroundColor: '#E7EEFF',
                color: '#0F3BAA',
                fontSize: '12px',
                borderRadius: '9999px',
                paddingTop: '8px',
                paddingBottom: '8px',
                paddingLeft: '20px',
                paddingRight: '20px',
                fontWeight: 600
              }}
            >
              QUI SOMMES-NOUS
            </div>
          </div>

          {/* Titre */}
          <h2 className="mb-6" style={{
            fontSize: '38px',
            fontWeight: 700,
            color: '#111827',
            marginBottom: '24px',
            lineHeight: 1.2
          }}>
            Genius Global,{" "}
            <span 
              className="px-3 py-1 rounded-full font-semibold"
              style={{
                backgroundColor: '#DCE6FF',
                color: '#111827',
                borderRadius: '9999px',
                paddingLeft: '12px',
                paddingRight: '12px',
                fontWeight: 600
              }}
            >
              fédération nationale
            </span>
          </h2>

          {/* Paragraphe */}
          <p className="mx-auto" style={{
            maxWidth: '680px',
            fontSize: '16px',
            color: '#4B5563',
            lineHeight: 1.7,
            marginBottom: '32px'
          }}>
            Une fédération qui rassemble <strong style={{ color: '#111827' }}>26 antennes</strong> présentes dans les <strong style={{ color: '#111827' }}>plus grandes écoles de commerce, d'ingénieurs et de design</strong> de France pour <strong style={{ color: '#111827' }}>promouvoir et développer l'entrepreneuriat étudiant</strong>
          </p>
        </div>

        {/* Section "Nos missions" - Remplacement de la vidéo */}
        <div className="mb-20" style={{ 
          paddingTop: '64px',
          paddingBottom: '40px'
        }}>
          <h2 className="text-center mb-4" style={{
            fontSize: '30px',
            fontWeight: 600,
            color: '#111827',
            marginBottom: '16px'
          }}>
            Nos missions
          </h2>
          <p className="text-center mb-12" style={{
            fontSize: '16px',
            color: '#4B5563',
            marginBottom: '48px',
            maxWidth: '600px',
            marginLeft: 'auto',
            marginRight: 'auto'
          }}>
            Nous accompagnons les étudiants entrepreneurs à chaque étape de leur projet.
          </p>

          {/* Grille 3 colonnes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Carte 1 - Connecter */}
            <div className="bg-white rounded-2xl p-6 border border-[#E5E7EB]" style={{
              borderRadius: '16px',
              padding: '24px'
            }}>
              <div className="mb-4 flex justify-center">
                <div className="w-12 h-12 flex items-center justify-center text-[#0F3BAA]">
                  <Network className="w-10 h-10" />
                </div>
              </div>
              <h3 className="text-center mb-3 font-semibold" style={{
                fontSize: '20px',
                fontWeight: 600,
                color: '#111827',
                marginBottom: '12px'
              }}>
                Connecter
              </h3>
              <p className="text-center" style={{
                fontSize: '16px',
                color: '#4B5563',
                lineHeight: 1.6
              }}>
                Mettre en relation les étudiants entrepreneurs avec des mentors, alumni et acteurs de l'écosystème.
              </p>
            </div>

            {/* Carte 2 - Accompagner */}
            <div className="bg-white rounded-2xl p-6 border border-[#E5E7EB]" style={{
              borderRadius: '16px',
              padding: '24px'
            }}>
              <div className="mb-4 flex justify-center">
                <div className="w-12 h-12 flex items-center justify-center text-[#0F3BAA]">
                  <GraduationCap className="w-10 h-10" />
                </div>
              </div>
              <h3 className="text-center mb-3 font-semibold" style={{
                fontSize: '20px',
                fontWeight: 600,
                color: '#111827',
                marginBottom: '12px'
              }}>
                Accompagner
              </h3>
              <p className="text-center" style={{
                fontSize: '16px',
                color: '#4B5563',
                lineHeight: 1.6
              }}>
                Proposer formations, événements et ressources pour transformer une idée en projet concret.
              </p>
            </div>

            {/* Carte 3 - Fédérer */}
            <div className="bg-white rounded-2xl p-6 border border-[#E5E7EB]" style={{
              borderRadius: '16px',
              padding: '24px'
            }}>
              <div className="mb-4 flex justify-center">
                <div className="w-12 h-12 flex items-center justify-center text-[#0F3BAA]">
                  <Users className="w-10 h-10" />
                </div>
              </div>
              <h3 className="text-center mb-3 font-semibold" style={{
                fontSize: '20px',
                fontWeight: 600,
                color: '#111827',
                marginBottom: '12px'
              }}>
                Fédérer
              </h3>
              <p className="text-center" style={{
                fontSize: '16px',
                color: '#4B5563',
                lineHeight: 1.6
              }}>
                Animer un réseau national d'associations étudiantes autour de l'innovation et de l'entrepreneuriat.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FormationsSection;
