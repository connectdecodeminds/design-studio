import { ArrowRight, MessageCircle, ClipboardList, Map } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section id="home" className="relative pt-20 md:pt-24 pb-12 md:pb-16 bg-gradient-to-br from-background via-soft-teal/20 to-soft-orange/20">
      {/* Decorative Shapes */}
      <div className="absolute right-0 top-20 w-1/2 h-full opacity-20 pointer-events-none hidden lg:block">
        <svg viewBox="0 0 400 400" className="w-full h-full">
          <path d="M100,200 Q150,100 200,200 T300,200" fill="none" stroke="hsl(174, 65%, 45%)" strokeWidth="40" opacity="0.3" />
          <path d="M150,250 Q200,150 250,250 T350,250" fill="none" stroke="hsl(32, 85%, 55%)" strokeWidth="40" opacity="0.3" />
          <path d="M50,150 Q100,50 150,150 T250,150" fill="none" stroke="hsl(270, 45%, 35%)" strokeWidth="40" opacity="0.3" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-6 sm:space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-accent">
                Revealing Your{" "}
                <span className="block mt-2">True Potential</span>
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground max-w-lg">
                Expert Clinical Psychology & Guidance for every stage of life
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
              <Button
                variant="outline"
                className="rounded-full border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground px-6 py-5 w-full sm:w-auto"
              >
                For Students & Parents
              </Button>
              <Button className="btn-primary rounded-full px-6 py-5 w-full sm:w-auto">
                For Students & Parents
              </Button>
            </div>
          </div>

          {/* Right Column - Process Card */}
          <div className="space-y-6 animate-slide-in-right" style={{ animationDelay: "0.2s" }}>
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-elevated border border-border">
              <h2 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-accent mb-1">
                Student Career Guidance
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground mb-6 sm:mb-8">From Confusion to Clarity</p>

              {/* Process Steps */}
              <div className="flex items-center justify-between gap-3 sm:gap-4">
                <div className="flex flex-col items-center gap-2 flex-1">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-center text-foreground">Discovery</span>
                </div>

                <div className="h-0.5 bg-border flex-1 max-w-12" />

                <div className="flex flex-col items-center gap-2 flex-1">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-secondary/10 border-2 border-secondary flex items-center justify-center">
                    <ClipboardList className="w-5 h-5 sm:w-6 sm:h-6 text-secondary" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-center text-foreground">Assessment</span>
                </div>

                <div className="h-0.5 bg-border flex-1 max-w-12" />

                <div className="flex flex-col items-center gap-2 flex-1">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-accent/10 border-2 border-accent flex items-center justify-center">
                    <Map className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-center text-foreground">Roadmap</span>
                </div>
              </div>
            </div>

            <Button className="btn-primary rounded-full w-full py-5 sm:py-6 text-base sm:text-lg group shadow-button">
              Start Your Journey
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
