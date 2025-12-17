import { Button } from "@/components/ui/button";
import { Code2 } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8">
            <svg viewBox="0 0 32 32" fill="currentColor" className="w-full h-full">
              <polygon points="16,4 28,28 16,20 4,28" />
            </svg>
          </div>
          <span className="text-xl font-bold">Proton</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#pricing" className="text-foreground hover:opacity-70 transition-opacity">Pricing</a>
          <a href="#work" className="text-foreground hover:opacity-70 transition-opacity">Work</a>
          <a href="#about" className="text-foreground hover:opacity-70 transition-opacity">About</a>
        </div>
        
        <Button variant="default" className="flex items-center gap-2">
          Get Started
          <Code2 className="w-4 h-4" />
        </Button>
      </div>
    </nav>
  );
};

export default Navbar;
