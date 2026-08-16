import { useState, useEffect, useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

// Import slide images
import slide1Image from "@/assets/slide-1.png";
import slide2Image from "@/assets/slide-2.png";
import slide4Image from "@/assets/slide-4.png";
import slide5Image from "@/assets/slide-5.png";

import { useTranslation } from "react-i18next";

export function Hero() {
  const { t, i18n } = useTranslation();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const slides = [
    {
      id: 1,
      title: t("hero.title1"),
      highlight: t("hero.highlight1"),
      description: t("hero.description1"),
      primaryBtn: t("common.bookCall"),
      secondaryBtn: t("hero.exploreServices"),
      bgGradient: "from-primary/5 via-white to-secondary/5",
      image: slide1Image,
      hasVideo: false,
      primaryLink: "/booking",
      secondaryLink: "/services",
    },
    {
      id: 2,
      title: t("hero.title2"),
      highlight: t("hero.highlight2"),
      description: t("hero.description2"),
      primaryBtn: t("hero.takeAssessment"),
      secondaryBtn: t("hero.learnMore"),
      bgGradient: "from-secondary/5 via-white to-primary/5",
      image: slide2Image,
      hasVideo: false,
      primaryLink: "/booking",
      secondaryLink: "/about",
    },
    {
      id: 4,
      title: t("hero.title4"),
      highlight: t("hero.highlight4"),
      description: t("hero.description4"),
      primaryBtn: t("common.bookCall"),
      secondaryBtn: t("hero.learnMore"),
      bgGradient: "from-green-50 via-white to-primary/5",
      image: slide4Image,
      hasVideo: false,
      primaryLink: "/booking",
      secondaryLink: "/services",
    },
    {
      id: 5,
      title: t("hero.title5"),
      highlight: t("hero.highlight5"),
      description: t("hero.description5"),
      primaryBtn: t("common.bookCall"),
      secondaryBtn: t("hero.exploreServices"),
      bgGradient: "from-rose-50 via-white to-secondary/5",
      image: slide5Image,
      hasVideo: false,
      primaryLink: "/booking",
      secondaryLink: "/services",
    },
  ];
  useEffect(() => {
    // Keep the slider in constant motion every 6 seconds
    const timer = setInterval(() => {
      goToNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentSlide]);

  const goToNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToPrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentSlide) return;
    setIsAnimating(true);
    setCurrentSlide(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  return (
    <section id="home" className="relative min-h-[calc(100vh-4rem)] flex items-center pt-16 md:pt-20 pb-8 md:pb-12 overflow-hidden">
      {/* Animated Background */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={cn(
            "absolute inset-0 bg-gradient-to-br transition-opacity duration-700",
            slide.bgGradient,
            currentSlide === index ? "opacity-100" : "opacity-0"
          )}
        />
      ))}


      {/* Navigation - Next Button Only */}
      <button
        onClick={goToNext}
        className="absolute right-4 md:right-8 top-[25%] md:top-1/2 -translate-y-1/2 z-30 w-11 h-11 md:w-14 md:h-14 rounded-full bg-white/90 backdrop-blur-sm shadow-xl border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-all duration-300 group"
        aria-label="Next slide"
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6 group-hover:scale-110 transition-transform" />
      </button>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center py-8 md:py-12">
          {/* Left Column - Slider Content */}
          <div className="space-y-8 sm:space-y-10 relative min-h-[350px] order-2 lg:order-1">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                className={cn(
                  "absolute inset-0 space-y-6 sm:space-y-8 transition-all duration-500",
                  currentSlide === index
                    ? "opacity-100 translate-x-0"
                    : index < currentSlide
                      ? "opacity-0 -translate-x-full"
                      : "opacity-0 translate-x-full"
                )}
              >
                <div className="space-y-4 sm:space-y-6 md:space-y-8 animate-fade-in w-full text-left">
                  <h1 className={cn(
                    "font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-accent",
                    i18n.language === "hi" ? "leading-[1.3] md:leading-[1.2]" : "leading-[1.2]"
                  )}>
                    {slide.title}
                    <span className="block mt-2 sm:mt-3 text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary pb-2">
                      {slide.highlight}
                    </span>
                  </h1>
                  <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-lg leading-relaxed opacity-90 text-left">
                    {slide.description}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-6 pt-2 w-full justify-start text-left">
                  <Link to={slide.secondaryLink} className="w-full sm:w-auto">
                    <Button
                      variant="outline"
                      className="rounded-full border-2 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground px-6 py-5 text-sm sm:text-base font-semibold w-full transition-all hover:scale-105"
                    >
                      {slide.secondaryBtn}
                    </Button>
                  </Link>
                  <Link to={slide.primaryLink} className="w-full sm:w-auto">
                    <Button className="btn-primary rounded-full px-6 py-5 text-sm sm:text-base font-semibold w-full shadow-button hover:shadow-elevated transition-all hover:scale-105">
                      {slide.primaryBtn}
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column - Image/Video Showcase */}
          <div className="relative order-1 lg:order-2">
            <div className="relative aspect-[4/3] md:aspect-square lg:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              {/* Image/Video Container */}
              {slides.map((slide, index) => (
                <div
                  key={slide.id}
                  className={cn(
                    "absolute inset-0 transition-all duration-700",
                    currentSlide === index
                      ? "opacity-100 scale-100 animate-ken-burns"
                      : "opacity-0 scale-105"
                  )}
                >
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}

              {/* Decorative Frame */}
              <div className="absolute inset-0 border-4 border-white/20 rounded-3xl pointer-events-none" />

              {/* Floating Badge */}
              <div className="absolute top-4 left-4 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg">
                <span className="text-sm font-semibold text-primary flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  {slides[currentSlide].hasVideo ? "Watch Video" : "Live Session"}
                </span>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl -z-10 blur-xl" />
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-full -z-10 blur-lg" />
          </div>
        </div>

        {/* Slider Dots & Progress */}
        <div className="flex justify-center items-center gap-4 sm:gap-6 mt-8">

          <div className="flex gap-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={cn(
                  "transition-all duration-300 rounded-full relative overflow-hidden",
                  currentSlide === index
                    ? "w-12 h-3 bg-primary/20"
                    : "w-3 h-3 bg-muted hover:bg-primary/50"
                )}
                aria-label={`Go to slide ${index + 1}`}
              >
                {currentSlide === index && (
                  <div
                    className="absolute inset-y-0 left-0 bg-primary rounded-full transition-all duration-100"
                    style={{
                      animation: "progress 6s linear",
                      width: "100%"
                    }}
                  />
                )}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* CSS for progress animation */}
      <style>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
        @keyframes ken-burns {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
        .animate-ken-burns {
          animation: ken-burns 6s ease-out forwards;
        }
      `}</style>
    </section>
  );
}
