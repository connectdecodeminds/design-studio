import { ArrowRight, Brain, GraduationCap, Heart, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Heart,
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
    <section id="services" className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Our Services
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive psychological and career guidance services tailored to your unique needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="card-elevated p-6 flex flex-col group animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div 
                className={`w-12 h-12 rounded-xl mb-4 flex items-center justify-center ${
                  service.color === "primary" 
                    ? "bg-soft-teal" 
                    : service.color === "secondary"
                    ? "bg-soft-orange"
                    : "bg-muted"
                }`}
              >
                <service.icon 
                  className={`w-6 h-6 ${
                    service.color === "primary" 
                      ? "text-primary" 
                      : service.color === "secondary"
                      ? "text-secondary"
                      : "text-accent"
                  }`} 
                />
              </div>

              <h3 className="font-serif text-xl font-bold mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">{service.description}</p>

              <ul className="space-y-2 mb-6 flex-grow">
                {service.items.map((item) => (
                  <li key={item} className="text-sm text-foreground flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>

              <Button 
                variant="outline" 
                className="rounded-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all"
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
