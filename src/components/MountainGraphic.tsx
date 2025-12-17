import { Code2 } from "lucide-react";

const MountainGraphic = () => {
  return (
    <section className="bg-secondary relative overflow-visible">
      {/* Sharp Irregular Zigzag Pattern - Yellow peaks into white */}
      <svg 
        viewBox="0 0 1440 140" 
        className="w-full h-28 md:h-36"
        preserveAspectRatio="none"
      >
        <path 
          d="M0,140 
             L0,140 
             L70,80 
             L110,140 
             L150,100 
             L200,140 
             L280,25 
             L340,140 
             L400,85 
             L450,140 
             L540,15 
             L610,140 
             L680,70 
             L740,140 
             L830,30 
             L900,140 
             L970,60 
             L1030,140 
             L1120,20 
             L1180,140 
             L1250,55 
             L1310,140 
             L1380,45 
             L1440,100 
             L1440,140 
             Z" 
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
