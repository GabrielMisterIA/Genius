import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-[#E5E7EB]" style={{ height: '72px' }}>
      <div className="container mx-auto px-6 h-full">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <div className="flex items-center gap-3" style={{ paddingLeft: '24px' }}>
            <div className="w-8 h-8 flex items-center justify-center">
              <img 
                src="/logo-genius.png" 
                alt="Genius Global Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-lg font-semibold text-gray-900" style={{ fontSize: '18px', fontWeight: 600 }}>Genius Global</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center" style={{ gap: '24px' }}>
            <a href="/" className="text-sm font-medium text-[#0F3BAA] transition-colors relative" style={{ fontSize: '14px', fontWeight: 500 }}>
              ACCUEIL
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0F3BAA] rounded-full"></span>
            </a>
            <a href="/nos-chiffres-cles" className="text-sm font-medium text-[#4B5563] hover:text-[#111827] transition-colors" style={{ fontSize: '14px', fontWeight: 500 }}>
              NOS CHIFFRES CLÉS
            </a>
            <a href="/nos-antennes" className="text-sm font-medium text-[#4B5563] hover:text-[#111827] transition-colors" style={{ fontSize: '14px', fontWeight: 500 }}>
              NOS ANTENNES
            </a>
            <a href="/nous-contacter" className="text-sm font-medium text-[#4B5563] hover:text-[#111827] transition-colors" style={{ fontSize: '14px', fontWeight: 500 }}>
              NOUS CONTACTER
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center">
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
