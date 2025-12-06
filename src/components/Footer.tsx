const Footer = () => {
  return (
    <footer className="text-white" style={{
      backgroundColor: '#01237d',
      paddingTop: '48px',
      paddingBottom: '32px'
    }}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">
          {/* Colonne 1 - Logo + description */}
          <div style={{ maxWidth: '360px' }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 flex items-center justify-center">
                <img 
                  src="/logo-genius.png" 
                  alt="Genius Global Logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-semibold" style={{
                fontSize: '18px',
                fontWeight: 600,
                color: 'white'
              }}>
                Genius Global
              </span>
            </div>
            <p style={{
              fontSize: '15px',
              color: 'rgba(255,255,255,0.8)',
              lineHeight: 1.6
            }}>
              Fédération nationale qui rassemble 26 antennes dans les plus grandes écoles de France pour promouvoir l'entrepreneuriat étudiant.
            </p>
          </div>

          {/* Colonne 2 - Navigation */}
          <div>
            <h3 className="mb-4 font-semibold uppercase" style={{
              fontSize: '15px',
              fontWeight: 600,
              color: 'white',
              marginBottom: '16px'
            }}>
              Navigation
            </h3>
            <ul className="space-y-2" style={{ gap: '10px' }}>
              <li>
                <a 
                  href="/" 
                  className="hover:text-white transition-all duration-200 hover:translate-x-1 inline-block"
                  style={{
                    fontSize: '15px',
                    color: 'rgba(255,255,255,0.75)'
                  }}
                >
                  Accueil
                </a>
              </li>
              <li>
                <a 
                  href="/nos-chiffres-cles" 
                  className="hover:text-white transition-all duration-200 hover:translate-x-1 inline-block"
                  style={{
                    fontSize: '15px',
                    color: 'rgba(255,255,255,0.75)'
                  }}
                >
                  Nos chiffres clés
                </a>
              </li>
              <li>
                <a 
                  href="/nos-antennes" 
                  className="hover:text-white transition-all duration-200 hover:translate-x-1 inline-block"
                  style={{
                    fontSize: '15px',
                    color: 'rgba(255,255,255,0.75)'
                  }}
                >
                  Nos antennes
                </a>
              </li>
              <li>
                <a 
                  href="/nous-contacter" 
                  className="hover:text-white transition-all duration-200 hover:translate-x-1 inline-block"
                  style={{
                    fontSize: '15px',
                    color: 'rgba(255,255,255,0.75)'
                  }}
                >
                  Nous contacter
                </a>
              </li>
            </ul>
          </div>

          {/* Colonne 3 - Contact */}
          <div>
            <h3 className="mb-4 font-semibold uppercase" style={{
              fontSize: '15px',
              fontWeight: 600,
              color: 'white',
              marginBottom: '16px'
            }}>
              Contact
            </h3>
            <div className="space-y-2" style={{ gap: '10px' }}>
              <p>
                <a 
                  href="mailto:contact@genius-global.fr" 
                  className="hover:text-white transition-colors"
                  style={{
                    fontSize: '15px',
                    color: 'rgba(255,255,255,0.9)'
                  }}
                >
                  contact@genius-global.fr
                </a>
              </p>
              <p style={{
                fontSize: '15px',
                color: 'rgba(255,255,255,0.75)'
              }}>
                01 42 56 78 90
              </p>
              <p style={{
                fontSize: '15px',
                color: 'rgba(255,255,255,0.75)',
                lineHeight: 1.6
              }}>
                15 Avenue des Champs-Élysées<br />
                75008 Paris
              </p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div 
          className="text-center"
          style={{
            borderTop: '1px solid rgba(255,255,255,0.15)',
            marginTop: '32px',
            paddingTop: '24px'
          }}
        >
          <p style={{
            fontSize: '13px',
            color: 'rgba(255,255,255,0.6)'
          }}>
            &copy; 2024 Genius Global. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
