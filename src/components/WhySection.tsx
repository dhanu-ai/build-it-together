const WhySection = () => {
  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-12">Why Proton?</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="w-12 h-12 flex items-center justify-center">
              <svg viewBox="0 0 32 32" fill="currentColor" className="w-8 h-8">
                <polygon points="16,4 28,28 16,20 4,28" />
              </svg>
            </div>
            <h3 className="text-xl font-bold">End-to-End Branding</h3>
            <p className="text-muted-foreground">
              From logo to launch materials, we handle every aspect of your visual identity so you can focus on building your business.
            </p>
          </div>
          
          <div className="space-y-4">
            <div className="w-12 h-12 flex items-center justify-center">
              <svg viewBox="0 0 32 32" fill="currentColor" className="w-8 h-8">
                <circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="16" cy="16" r="4" />
              </svg>
            </div>
            <h3 className="text-xl font-bold">Iconic Design Focus</h3>
            <p className="text-muted-foreground">
              We create brands that stand out and stick in people's minds. No generic templates—just memorable, custom work.
            </p>
          </div>
          
          <div className="space-y-4">
            <div className="w-12 h-12 flex items-center justify-center">
              <svg viewBox="0 0 32 32" fill="currentColor" className="w-8 h-8">
                <rect x="4" y="4" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" />
                <line x1="4" y1="16" x2="28" y2="16" stroke="currentColor" strokeWidth="2" />
                <line x1="16" y1="4" x2="16" y2="28" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
            <h3 className="text-xl font-bold">Systematic Approach</h3>
            <p className="text-muted-foreground">
              Every deliverable fits together. Your brand stays consistent whether it's on a billboard or a business card.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhySection;
