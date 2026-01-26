import { ArrowRight, Brain, GraduationCap, Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/decode-minds-logo.png";

const services = [
  {
    icon: logo,
    isCustomIcon: true,
    title: "Personal & Clinical Counseling",
    description: "Anxiety, Relationships, Life Transitions",
    items: ["Anxiety Management", "Relationship Issues", "Life Transitions"],
    color: "primary",
    cta: "Heal & Grow",
  },
  {
    icon: GraduationCap,
    title: "Student & Career Guidance",
    description: "Science vs. Commerce vs. Arts",
    items: ["Stream Selection", "Career Planning", "College Guidance"],
    color: "secondary",
    cta: "Find Your Path",
  },
  {
    icon: Brain,
    title: "Holland Codes Aptitude Test",
    description: "Discover your personality type",
    items: ["Scientific Assessment", "Detailed Report", "Career Matching"],
    color: "accent",
    cta: "Take the Test",
  },
  {
    icon: Sparkles,
    title: "Exam Anxiety & Performance",
    description: "Build confidence for exams",
    items: ["Stress Management", "Study Techniques", "Performance Psychology"],
    color: "primary",
    cta: "Build Confidence",
  },
];

export function Services() {
  return (
    <section id="services" className="py-8 sm:py-12 md:py-16 bg-white min-h-[70vh] flex items-center">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* About Us Title */}
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-accent">
            About Us
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="bg-white rounded-2xl p-5 sm:p-6 flex flex-col shadow-card hover:shadow-elevated transition-all duration-300 animate-fade-in border border-border/50"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="mb-4 sm:mb-5">
                <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto">
                  <div
                    className={`w-full h-full rounded-2xl flex items-center justify-center p-3 ${service.color === "primary"
                      ? "bg-soft-teal"
                      : service.color === "secondary"
                        ? "bg-soft-orange"
                        : "bg-muted"
                      }`}
                  >
                    {service.isCustomIcon ? (
                      <img src={service.icon as string} alt="" className="w-full h-full object-contain" />
                    ) : (
                      <service.icon
                        className={`w-8 h-8 sm:w-10 sm:h-10 ${service.color === "primary"
                          ? "text-primary"
                          : service.color === "secondary"
                            ? "text-secondary"
                            : "text-accent"
                          }`}
                      />
                    )}
                  </div>
                </div>
              </div>

              <h3 className="font-serif text-lg sm:text-xl font-bold mb-2 text-accent text-center">{service.title}</h3>
              <p className="text-muted-foreground text-xs sm:text-sm mb-4 text-center">{service.description}</p>

              <ul className="space-y-2 mb-5 sm:mb-6 flex-grow">
                {service.items.map((item) => (
                  <li key={item} className="text-xs sm:text-sm text-foreground flex items-start gap-2">
                    <span className="w-1 h-1 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant="outline"
                className="rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all w-full text-sm sm:text-base py-5"
              >
                {service.cta}
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
