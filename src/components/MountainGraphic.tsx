import { Code2 } from "lucide-react";

const MountainGraphic = () => {
  return (
    <section className="bg-secondary relative overflow-hidden">
      {/* Irregular Mountain Silhouette */}
      <svg 
        viewBox="0 0 1440 220" 
        className="w-full h-36 md:h-52"
        preserveAspectRatio="none"
      >
        {/* Organic irregular mountain peaks - sharp, uneven, natural */}
        <path 
          d="M0,220 
             L0,180 
             L45,160 
             L80,185 
             L120,110 
             L160,145 
             L200,95 
             L240,130 
             L300,55 
             L350,100 
             L400,70 
             L450,120 
             L520,35 
             L580,85 
             L640,45 
             L700,90 
             L750,60 
             L820,25 
             L880,75 
             L940,40 
             L1000,95 
             L1060,50 
             L1120,80 
             L1180,30 
             L1240,70 
             L1300,45 
             L1360,90 
             L1400,55 
             L1440,75 
             L1440,220 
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
