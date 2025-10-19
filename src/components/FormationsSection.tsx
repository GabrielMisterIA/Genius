import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Users, Star } from "lucide-react";

const FormationsSection = () => {
  const formations = [
    {
      title: "Maîtriser le Droit du Travail",
      description: "Formation complète sur les fondamentaux du droit du travail français",
      modules: 17,
      duration: "40 heures",
      students: 1250,
      rating: 4.9,
      badge: "BESTSELLER",
      badgeColor: "secondary"
    },
    {
      title: "Gestion de la Paie",
      description: "Apprenez à gérer la paie de A à Z avec expertise",
      modules: 12,
      duration: "30 heures",
      students: 890,
      rating: 4.8,
      badge: "NOUVEAU",
      badgeColor: "accent"
    },
    {
      title: "Management RH",
      description: "Développez vos compétences en management des ressources humaines",
      modules: 15,
      duration: "35 heures",
      students: 670,
      rating: 4.9,
      badge: "POPULAIRE",
      badgeColor: "primary"
    }
  ];

  return (
    <section id="formations" className="py-24 relative">
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[120px]"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <Badge className="bg-secondary/20 text-secondary border-0 px-6 py-2 text-sm font-bold">
            NOS FORMATIONS
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold">
            Développez vos <span className="text-gradient">compétences RH</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Des formations certifiantes conçues par des experts pour vous accompagner dans votre évolution professionnelle
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {formations.map((formation, index) => (
            <Card 
              key={index}
              className="group bg-card/50 border-border hover:border-primary transition-all duration-300 hover:shadow-[var(--shadow-glow)] overflow-hidden"
            >
              <CardHeader className="space-y-4">
                <Badge 
                  className={`w-fit border-0 ${
                    formation.badgeColor === 'secondary' ? 'bg-secondary text-secondary-foreground' :
                    formation.badgeColor === 'accent' ? 'bg-accent text-accent-foreground' :
                    'bg-primary text-primary-foreground'
                  }`}
                >
                  {formation.badge}
                </Badge>
                
                <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                  {formation.title}
                </CardTitle>
                
                <CardDescription className="text-base">
                  {formation.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{formation.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>{formation.students}+</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 fill-primary text-primary" />
                    <span>{formation.rating}</span>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-4">
                    {formation.modules} modules • Certification incluse
                  </p>
                  <Button variant="default" className="w-full">
                    Découvrir la formation
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FormationsSection;
