import { ArrowRight, MessageCircle, ClipboardList, Map } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section id="home" className="relative min-h-[calc(100vh-4rem)] flex items-center pt-16 md:pt-20 pb-8 md:pb-12 bg-white overflow-hidden">
      {/* Decorative Shapes */}
      <div className="absolute right-0 top-20 w-1/2 h-full opacity-20 pointer-events-none hidden lg:block">
        <svg viewBox="0 0 400 400" className="w-full h-full">
          <path d="M100,200 Q150,100 200,200 T300,200" fill="none" stroke="hsl(174, 65%, 45%)" strokeWidth="40" opacity="0.3" />
          <path d="M150,250 Q200,150 250,250 T350,250" fill="none" stroke="hsl(32, 85%, 55%)" strokeWidth="40" opacity="0.3" />
          <path d="M50,150 Q100,50 150,150 T250,150" fill="none" stroke="hsl(270, 45%, 35%)" strokeWidth="40" opacity="0.3" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-20 items-center py-8 md:py-12">
          {/* Left Column */}
          <div className="space-y-8 sm:space-y-10 animate-fade-in">
            <div className="space-y-5 sm:space-y-6">
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-accent">
                Revealing Your{" "}
                <span className="block mt-3 text-primary">True Potential</span>
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-lg leading-relaxed">
                Expert Clinical Psychology & Guidance for every stage of life
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-5">
              <Button
                variant="outline"
                className="rounded-full border-2 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground px-8 py-6 text-base sm:text-lg font-semibold w-full sm:w-auto transition-all hover:scale-105"
              >
                For Students & Parents
              </Button>
              <Button className="btn-primary rounded-full px-8 py-6 text-base sm:text-lg font-semibold w-full sm:w-auto shadow-button hover:shadow-elevated transition-all hover:scale-105">
                For Students & Parents
              </Button>
            </div>
          </div>

          {/* Right Column - Process Card */}
          <div className="space-y-6 sm:space-y-8 animate-slide-in-right" style={{ animationDelay: "0.2s" }}>
            <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-elevated border-2 border-border hover:border-primary/30 transition-all">
              <div className="text-center mb-8 sm:mb-10">
                <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-accent mb-2">
                  Student Career Guidance
                </h2>
                <p className="text-base sm:text-lg text-muted-foreground">From Confusion to Clarity</p>
              </div>

              {/* Process Steps with Descriptions */}
              <div className="space-y-6 sm:space-y-8">
                {/* Discovery Step */}
                <div className="relative">
                  <div className="flex items-start gap-4 sm:gap-5">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary/10 border-3 border-primary flex items-center justify-center flex-shrink-0 hover:scale-110 transition-transform">
                      <MessageCircle className="w-7 h-7 sm:w-9 sm:h-9 text-primary" />
                    </div>
                    <div className="flex-1 pt-2">
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-accent mb-1">Discovery</h3>
                      <p className="text-sm sm:text-base text-muted-foreground">
                        Understanding your interests, strengths, and aspirations through one-on-one consultation
                      </p>
                    </div>
                  </div>
                  {/* Connector Line */}
                  <div className="absolute left-8 sm:left-10 top-20 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-transparent h-8" />
                </div>

                {/* Assessment Step */}
                <div className="relative">
                  <div className="flex items-start gap-4 sm:gap-5">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-secondary/10 border-3 border-secondary flex items-center justify-center flex-shrink-0 hover:scale-110 transition-transform">
                      <ClipboardList className="w-7 h-7 sm:w-9 sm:h-9 text-secondary" />
                    </div>
                    <div className="flex-1 pt-2">
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-accent mb-1">Assessment</h3>
                      <p className="text-sm sm:text-base text-muted-foreground">
                        Scientific psychometric tests including Holland Codes to identify your personality type
                      </p>
                    </div>
                  </div>
                  {/* Connector Line */}
                  <div className="absolute left-8 sm:left-10 top-20 bottom-0 w-0.5 bg-gradient-to-b from-secondary via-accent to-transparent h-8" />
                </div>

                {/* Roadmap Step */}
                <div>
                  <div className="flex items-start gap-4 sm:gap-5">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-accent/10 border-3 border-accent flex items-center justify-center flex-shrink-0 hover:scale-110 transition-transform">
                      <Map className="w-7 h-7 sm:w-9 sm:h-9 text-accent" />
                    </div>
                    <div className="flex-1 pt-2">
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-accent mb-1">Roadmap</h3>
                      <p className="text-sm sm:text-base text-muted-foreground">
                        Personalized action plan with career options, college guidance, and next steps
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Button className="btn-primary rounded-full w-full py-6 sm:py-7 text-lg sm:text-xl font-semibold shadow-button hover:shadow-elevated transition-all hover:scale-105 group">
              Start Your Journey
              <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
