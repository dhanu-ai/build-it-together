import { Code2 } from "lucide-react";

const MountainGraphic = () => {
  return (
    <section className="bg-secondary relative overflow-hidden">
      {/* Mountain/Triangle Pattern */}
      <svg 
        viewBox="0 0 1200 200" 
        className="w-full h-32 md:h-48"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="mountainGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(72 100% 50%)" />
            <stop offset="100%" stopColor="hsl(72 100% 50%)" />
          </linearGradient>
        </defs>
        
        {/* Multiple triangular peaks */}
        <polygon 
          points="0,200 100,80 200,200" 
          fill="hsl(72 100% 50%)"
        />
        <polygon 
          points="150,200 280,60 410,200" 
          fill="hsl(72 100% 50%)"
        />
        <polygon 
          points="350,200 500,40 650,200" 
          fill="hsl(72 100% 50%)"
        />
        <polygon 
          points="580,200 720,70 860,200" 
          fill="hsl(72 100% 50%)"
        />
        <polygon 
          points="780,200 920,50 1060,200" 
          fill="hsl(72 100% 50%)"
        />
        <polygon 
          points="980,200 1100,80 1200,200" 
          fill="hsl(72 100% 50%)"
        />
      </svg>
      
      {/* Code Icon */}
      <div className="absolute right-8 top-1/2 transform -translate-y-1/2 bg-secondary rounded-full p-3 border-2 border-background">
        <Code2 className="w-5 h-5 text-secondary-foreground" />
      </div>
    </section>
  );
};

export default MountainGraphic;
