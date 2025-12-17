import { Code2 } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="min-h-screen bg-background pt-24 pb-16 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            Build a Brand<br />
            <span className="italic font-serif">That Feels Iconic</span>
          </h1>
          
          <p className="text-lg md:text-xl mb-8 max-w-lg text-muted-foreground">
            Proton creates complete visual identities: logos, branding systems, tone of voice, brand universes, and high-end mockups that make your business unforgettable.
          </p>
          
          <p className="text-sm font-semibold tracking-wide uppercase">
            Launch a brand people remember.
          </p>
        </div>
      </div>
      
      {/* Large Arrow Icon */}
      <div className="absolute right-8 md:right-16 lg:right-24 top-1/3 transform -translate-y-1/2">
        <svg 
          viewBox="0 0 100 120" 
          className="w-32 h-40 md:w-48 md:h-56 lg:w-64 lg:h-72"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <polygon points="50,10 90,100 50,70 10,100" />
        </svg>
      </div>
      
      {/* Code Icon */}
      <div className="absolute right-8 bottom-32 bg-secondary rounded-full p-3">
        <Code2 className="w-5 h-5 text-secondary-foreground" />
      </div>
    </section>
  );
};

export default HeroSection;
