import { Button } from "@/components/ui/button";
import heroBackground from "@/assets/hero-background.jpg";

interface HeroSectionProps {
  onCtaClick: () => void;
}

export const HeroSection = ({ onCtaClick }: HeroSectionProps) => {
  return (
    <section 
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${heroBackground})` }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-primary/70"></div>
      
      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground leading-tight">
            A Big Change is{" "}
            <span className="bg-gradient-accent bg-clip-text text-transparent">
              Underway
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl lg:text-3xl text-primary-foreground/90 max-w-3xl mx-auto font-medium leading-relaxed">
            Most companies won't survive. AI is changing business forever.
          </p>
          
          <div className="pt-8 animate-scale-in">
            <Button 
              variant="hero" 
              size="lg"
              onClick={onCtaClick}
            >
              Test Your AI Readiness
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary-foreground/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};