import Navbar from "@/components/Navbar";

const NosChiffresCles = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <div className="container mx-auto px-6 py-16">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Nos <span className="text-primary">Chiffres Clés</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Découvrez les performances et l'impact de Genius Global à travers nos statistiques.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="text-center p-8 bg-card rounded-lg border border-border">
              <div className="text-4xl font-bold text-primary mb-2">95%</div>
              <div className="text-sm text-muted-foreground">Taux de satisfaction</div>
            </div>
            <div className="text-center p-8 bg-card rounded-lg border border-border">
              <div className="text-4xl font-bold text-primary mb-2">10,000+</div>
              <div className="text-sm text-muted-foreground">Étudiants formés</div>
            </div>
            <div className="text-center p-8 bg-card rounded-lg border border-border">
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-sm text-muted-foreground">Entreprises partenaires</div>
            </div>
            <div className="text-center p-8 bg-card rounded-lg border border-border">
              <div className="text-4xl font-bold text-primary mb-2">15</div>
              <div className="text-sm text-muted-foreground">Années d'expérience</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default NosChiffresCles;
