import { Button } from "@/components/ui/button";
import { Menu, ShoppingCart } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="grid grid-cols-3 gap-1 w-8 h-8">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 bg-primary rounded-sm"></div>
              ))}
            </div>
            <span className="text-xl font-bold">Genius Global</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="/" className="text-sm font-semibold text-foreground hover:text-primary transition-colors">
              ACCUEIL
            </a>
            <a href="/nos-chiffres-cles" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              NOS CHIFFRES CLÉS
            </a>
            <a href="/nos-antennes" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              NOS ANTENNES
            </a>
            <a href="/nous-contacter" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              NOUS CONTACTER
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center gap-3">
            <Button variant="default" size="default" className="hidden sm:inline-flex">
              DÉCOUVRIR LE BUREAU 2025-2026
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
