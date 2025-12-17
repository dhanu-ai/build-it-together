const HeroSection = () => {
  return (
    <section className="min-h-screen bg-background pt-24 pb-16 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl relative z-10">
          <h1 
            className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6 opacity-0 animate-fade-up"
            style={{ animationDelay: '0.1s' }}
          >
            Build a Brand<br />
            <span className="italic font-serif">That Feels Iconic</span>
          </h1>
          
          <p 
            className="text-lg md:text-xl mb-8 max-w-lg text-muted-foreground opacity-0 animate-fade-up"
            style={{ animationDelay: '0.3s' }}
          >
            Proton creates complete visual identities: logos, branding systems, tone of voice, brand universes, and high-end mockups that make your business unforgettable.
          </p>
          
          <p 
            className="text-sm font-semibold tracking-widest uppercase opacity-0 animate-fade-up"
            style={{ animationDelay: '0.5s' }}
          >
            Launch a brand people remember.
          </p>
        </div>
      </div>
      
      {/* Floating Logo Mark */}
      <div className="absolute right-8 md:right-16 lg:right-24 top-1/4 md:top-1/3 transform">
        <div className="animate-float">
          <svg 
            viewBox="0 0 120 140" 
            className="w-32 h-40 md:w-48 md:h-56 lg:w-64 lg:h-72 drop-shadow-2xl"
            fill="currentColor"
          >
            {/* Main arrow shape with slight 3D effect */}
            <polygon 
              points="60,5 110,115 60,85 10,115" 
              className="fill-foreground"
            />
            {/* Inner highlight */}
            <polygon 
              points="60,20 90,95 60,75 30,95" 
              className="fill-background opacity-20"
            />
          </svg>
        </div>
        
        {/* Orbiting small element */}
        <div className="absolute -top-4 -right-4 animate-float-delayed">
          <div className="w-4 h-4 md:w-6 md:h-6 bg-foreground rounded-full" />
        </div>
      </div>
      
      {/* Irregular Mountain Silhouette */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg 
          viewBox="0 0 1440 200" 
          className="w-full h-32 md:h-48 lg:h-56"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          {/* Organic, irregular mountain peaks */}
          <path 
            d="M0,200 L0,140 
               C50,135 80,150 120,120 
               C160,90 180,100 220,80 
               C280,50 300,70 360,45 
               C400,28 440,55 500,40 
               C560,25 600,60 680,35 
               C740,15 800,50 880,30 
               C940,15 1000,45 1080,25 
               C1140,10 1180,40 1240,20 
               C1300,5 1360,30 1400,15 
               L1440,10 L1440,200 Z" 
            className="fill-foreground"
          />
          {/* Secondary ridge for depth */}
          <path 
            d="M0,200 L0,160 
               C80,155 120,170 200,145 
               C280,120 340,140 420,115 
               C500,90 560,110 640,95 
               C720,80 780,100 860,85 
               C940,70 1000,90 1080,75 
               C1160,60 1220,80 1300,65 
               C1360,55 1400,70 1440,60 
               L1440,200 Z" 
            className="fill-foreground opacity-60"
          />
        </svg>
      </div>
      
      {/* Floating accent shapes */}
      <div className="absolute left-[10%] top-[60%] animate-float-delayed opacity-30">
        <div className="w-3 h-3 bg-foreground rotate-45" />
      </div>
      <div className="absolute left-[25%] top-[75%] animate-float opacity-20">
        <div className="w-2 h-2 bg-foreground rounded-full" />
      </div>
    </section>
  );
};

export default HeroSection;
