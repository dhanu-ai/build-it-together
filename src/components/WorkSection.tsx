import { Code2 } from "lucide-react";
import workTypography from "@/assets/work-typography.jpg";
import workPackaging from "@/assets/work-packaging.jpg";
import workSketches from "@/assets/work-sketches.jpg";
import workDrawing from "@/assets/work-drawing.jpg";
import workCollage from "@/assets/work-collage.jpg";

const WorkSection = () => {
  return (
    <section className="bg-background relative">
      {/* Who We Are */}
      <div className="container mx-auto px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Who We Are</h2>
          <p className="text-muted-foreground leading-relaxed">
            Proton is a branding studio built to create identities that feel structured, premium, and emotionally strong. Every brand we build follows one principle: nothing should be accidental.
          </p>
        </div>
        
        {/* Work Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative">
          <div className="aspect-[4/3] overflow-hidden">
            <img 
              src={workTypography} 
              alt="Typography design" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-[4/3] overflow-hidden">
            <img 
              src={workPackaging} 
              alt="Packaging design" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-[4/3] overflow-hidden">
            <img 
              src={workSketches} 
              alt="Logo sketches" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="aspect-[4/3] overflow-hidden">
            <img 
              src={workDrawing} 
              alt="Hand drawing logo" 
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Code Icon */}
          <div className="absolute -right-4 top-1/2 transform -translate-y-1/2 bg-secondary rounded-full p-3 border-2 border-foreground z-10">
            <Code2 className="w-5 h-5 text-secondary-foreground" />
          </div>
        </div>
      </div>
      
      {/* Our Approach */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Our Approach</h2>
            <p className="text-muted-foreground leading-relaxed">
              Proton blends discipline with creativity. We design systems, not random visuals. We refine messaging, not just colors. We build identities that scale, communicate, and persuade. Your brand should feel intentional. Proton ensures it does.
            </p>
          </div>
          
          <div className="relative">
            <div className="aspect-square overflow-hidden">
              <img 
                src={workCollage} 
                alt="Creative process collage" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* Zigzag Mountain Pattern at Bottom */}
      <div className="relative">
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
            className="fill-foreground"
          />
        </svg>
        
        {/* Code Icon on zigzag */}
        <div className="absolute right-8 bottom-8 bg-secondary rounded-full p-3 border-2 border-foreground z-10">
          <Code2 className="w-5 h-5 text-secondary-foreground" />
        </div>
      </div>
    </section>
  );
};

export default WorkSection;
