import { Code2 } from "lucide-react";

const services = [
  {
    title: "Logo Design",
    description: "Distinct marks built to scale across screens, packaging, and print."
  },
  {
    title: "Brand Identity Systems",
    description: "Color palettes, typography, spacing systems, iconography, and guidelines that keep your brand consistent everywhere."
  },
  {
    title: "Brand Universe & Visual Direction",
    description: "Moodboards, style direction, and storytelling that define how your brand feels and communicates."
  },
  {
    title: "Tone of Voice & Messaging",
    description: "Clear, consistent language for websites, ads, social posts, and internal communications."
  },
  {
    title: "Mockups & Brand Kits",
    description: "Realistic product mockups, social templates, and ready-to-use assets."
  }
];

const ServicesSection = () => {
  return (
    <section className="bg-secondary py-20 relative">
      <div className="container mx-auto px-6">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-2">What We Do</h2>
          <p className="text-lg italic text-muted-foreground font-serif">Complete Branding, Done Right</p>
        </div>
        
        <div className="space-y-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="border-b border-border pb-8 last:border-b-0"
            >
              <h3 className="text-xl md:text-2xl font-bold mb-2">{service.title}</h3>
              <p className="text-muted-foreground max-w-2xl">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Code Icon */}
      <div className="absolute right-8 top-8 bg-background rounded-full p-3">
        <Code2 className="w-5 h-5 text-foreground" />
      </div>
    </section>
  );
};

export default ServicesSection;
