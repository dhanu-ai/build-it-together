const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8">
              <svg viewBox="0 0 32 32" fill="currentColor" className="w-full h-full">
                <polygon points="16,4 28,28 16,20 4,28" />
              </svg>
            </div>
            <span className="text-xl font-bold">Proton</span>
          </div>
          
          <div className="flex flex-wrap gap-8">
            <a href="#work" className="hover:opacity-70 transition-opacity">Work</a>
            <a href="#pricing" className="hover:opacity-70 transition-opacity">Pricing</a>
            <a href="#about" className="hover:opacity-70 transition-opacity">About</a>
            <a href="#contact" className="hover:opacity-70 transition-opacity">Contact</a>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-primary-foreground/20 text-sm opacity-70">
          <p>© 2024 Proton. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
