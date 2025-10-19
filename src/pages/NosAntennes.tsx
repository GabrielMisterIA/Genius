import Navbar from "@/components/Navbar";

const NosAntennes = () => {
  const antennes = [
    {
      ville: "Paris",
      adresse: "15 Avenue des Champs-Élysées, 75008 Paris",
      telephone: "01 42 56 78 90",
      email: "paris@genius-global.fr"
    },
    {
      ville: "Lyon",
      adresse: "25 Rue de la République, 69002 Lyon",
      telephone: "04 78 45 67 89",
      email: "lyon@genius-global.fr"
    },
    {
      ville: "Marseille",
      adresse: "10 La Canebière, 13001 Marseille",
      telephone: "04 91 23 45 67",
      email: "marseille@genius-global.fr"
    },
    {
      ville: "Lille",
      adresse: "5 Grand Place, 59000 Lille",
      telephone: "03 20 12 34 56",
      email: "lille@genius-global.fr"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <div className="container mx-auto px-6 py-16">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Nos <span className="text-primary">Antennes</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Retrouvez Genius Global dans toute la France. Nos équipes vous accompagnent localement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {antennes.map((antenne, index) => (
              <div key={index} className="p-8 bg-card rounded-lg border border-border hover:border-primary transition-colors">
                <h3 className="text-2xl font-bold mb-4 text-primary">{antenne.ville}</h3>
                <div className="space-y-3 text-muted-foreground">
                  <p className="flex items-start gap-2">
                    <span className="font-medium">📍</span>
                    {antenne.adresse}
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="font-medium">📞</span>
                    {antenne.telephone}
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="font-medium">✉️</span>
                    {antenne.email}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default NosAntennes;
