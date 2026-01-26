import { ArrowRight, MessageCircle, ClipboardList, Map } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroDecoration from "@/assets/hero-decoration.png";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen pt-20 md:pt-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 hero-gradient opacity-50" />
      
      {/* Decorative Image */}
      <div className="absolute right-0 top-1/4 w-1/2 h-3/4 opacity-30 md:opacity-50 pointer-events-none">
        <img 
          src={heroDecoration} 
          alt="" 
          className="w-full h-full object-contain object-right"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[calc(100vh-5rem)]">
          {/* Left Column */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Revealing Your{" "}
                <span className="text-highlight">True Potential</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-lg">
                Expert Clinical Psychology & Career Guidance for every stage of life. 
                Transform confusion into clarity.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button 
                variant="outline" 
                className="rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground px-6"
              >
                For Students & Parents
              </Button>
              <Button className="btn-primary rounded-full px-6">
                For Students & Parents
              </Button>
            </div>
          </div>

          {/* Right Column - Process Steps */}
          <div className="space-y-6 animate-slide-in-right" style={{ animationDelay: "0.2s" }}>
            <div className="bg-card rounded-3xl p-6 md:p-8 shadow-card">
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-accent mb-2">
                Student Career Guidance
              </h2>
              <p className="text-muted-foreground mb-8">From Confusion to Clarity</p>

              {/* Process Steps */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex flex-col items-center gap-2 flex-1">
                  <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <span className="text-sm font-medium text-center">Discovery</span>
                </div>
                
                <div className="h-0.5 bg-border flex-1 max-w-8" />
                
                <div className="flex flex-col items-center gap-2 flex-1">
                  <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center">
                    <ClipboardList className="w-6 h-6 text-secondary-foreground" />
                  </div>
                  <span className="text-sm font-medium text-center">Assessment</span>
                </div>
                
                <div className="h-0.5 bg-border flex-1 max-w-8" />
                
                <div className="flex flex-col items-center gap-2 flex-1">
                  <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center">
                    <Map className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <span className="text-sm font-medium text-center">Roadmap</span>
                </div>
              </div>
            </div>

            <Button className="btn-primary rounded-full w-full py-6 text-lg group">
              Start Your Journey
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
