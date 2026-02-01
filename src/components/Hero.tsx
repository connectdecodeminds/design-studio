import { useState, useEffect, useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Play, Pause, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

// Import slide images
import slide1Image from "@/assets/slide-1.png";
import slide2Image from "@/assets/slide-2.png";
import slide3Image from "@/assets/slide-3.png";

import { useTranslation } from "react-i18next";

export function Hero() {
  const { t } = useTranslation();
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
      hasVideo: true,
      videoUrl: "https://videos.pexels.com/video-files/3195394/3195394-uhd_2560_1440_25fps.mp4",
      primaryLink: "/booking",
      secondaryLink: "/about",
    },
    {
      id: 3,
      title: t("hero.title3"),
      highlight: t("hero.highlight3"),
      description: t("hero.description3"),
      primaryBtn: t("hero.startPlanning"),
      secondaryBtn: t("hero.readMore"),
      bgGradient: "from-purple/5 via-white to-primary/5",
      image: slide3Image,
      hasVideo: false,
      primaryLink: "/booking",
      secondaryLink: "/services",
    },
  ];
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Don't auto-advance if video is playing
    if (isPlaying) return;

    const timer = setInterval(() => {
      goToNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentSlide, isPlaying]);

  // Handle video playback when slide changes
  useEffect(() => {
    if (videoRef.current) {
      if (slides[currentSlide].hasVideo) {
        videoRef.current.currentTime = 0;
      } else {
        setIsPlaying(false);
      }
    }
  }, [currentSlide]);

  const goToNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsPlaying(false);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToPrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsPlaying(false);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentSlide) return;
    setIsAnimating(true);
    setCurrentSlide(index);
    setIsPlaying(false);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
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

      {/* Slider Navigation Arrows */}
      <button
        onClick={goToPrev}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/90 backdrop-blur-sm shadow-lg border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 group"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 group-hover:scale-110 transition-transform" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/90 backdrop-blur-sm shadow-lg border border-border flex items-center justify-center text-foreground hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 group"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 group-hover:scale-110 transition-transform" />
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
                <div className="space-y-4 sm:space-y-5">
                  <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-accent">
                    {slide.title}{" "}
                    <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                      {slide.highlight}
                    </span>
                  </h1>
                  <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed">
                    {slide.description}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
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
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-105"
                  )}
                >
                  {slide.hasVideo ? (
                    <div className="relative w-full h-full">
                      {/* Video Poster/Thumbnail */}
                      <img
                        src={slide.image}
                        alt={slide.title}
                        className={cn(
                          "w-full h-full object-cover absolute inset-0 transition-opacity duration-300",
                          isPlaying && currentSlide === index ? "opacity-0" : "opacity-100"
                        )}
                      />
                      {/* Video Element */}
                      <video
                        ref={videoRef}
                        src={slide.videoUrl}
                        className={cn(
                          "w-full h-full object-cover",
                          isPlaying && currentSlide === index ? "opacity-100" : "opacity-0"
                        )}
                        muted={isMuted}
                        loop
                        playsInline
                        onEnded={() => setIsPlaying(false)}
                      />
                      {/* Video Controls Overlay */}
                      {currentSlide === index && (
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent">
                          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                            <button
                              onClick={togglePlayPause}
                              className="w-14 h-14 rounded-full bg-white/90 backdrop-blur-sm shadow-lg flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-300 group"
                            >
                              {isPlaying ? (
                                <Pause className="w-6 h-6" />
                              ) : (
                                <Play className="w-6 h-6 ml-1" />
                              )}
                            </button>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={toggleMute}
                                className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm shadow-md flex items-center justify-center text-foreground hover:bg-white transition-all"
                              >
                                {isMuted ? (
                                  <VolumeX className="w-5 h-5" />
                                ) : (
                                  <Volume2 className="w-5 h-5" />
                                )}
                              </button>
                            </div>
                          </div>
                          {/* Play Button Center (when not playing) */}
                          {!isPlaying && (
                            <button
                              onClick={togglePlayPause}
                              className="absolute inset-0 flex items-center justify-center"
                            >
                              <div className="w-20 h-20 rounded-full bg-white/90 backdrop-blur-sm shadow-xl flex items-center justify-center text-primary hover:scale-110 transition-transform duration-300">
                                <Play className="w-10 h-10 ml-1" />
                              </div>
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  ) : (
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="w-full h-full object-cover"
                    />
                  )}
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
        <div className="flex justify-center items-center gap-4 mt-8">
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
                      animation: isPlaying ? "none" : "progress 6s linear",
                      width: "100%"
                    }}
                  />
                )}
              </button>
            ))}
          </div>
          {/* <span className="text-sm text-muted-foreground">
            {currentSlide + 1} / {slides.length}
          </span> */}
        </div>
      </div>

      {/* CSS for progress animation */}
      <style>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </section>
  );
}
