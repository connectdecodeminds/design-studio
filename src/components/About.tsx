import { Award, Brain, Heart, MapPin, Mail, Phone } from "lucide-react";
import counselorImage from "@/assets/counselor-atul.png";

const credentials = [
  {
    icon: Award,
    title: "Certified Clinician",
    description: "(Not just a coach)",
  },
  {
    icon: Brain,
    title: "Neuro-Science Based Approach",
    description: "Evidence-driven methods",
  },
  {
    icon: Heart,
    title: "Holistic Life Strategy",
    description: "Mind, career & wellbeing",
  },
];

export function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Image & Contact */}
          <div className="relative">
            <div className="bg-accent rounded-3xl p-8 md:p-10">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-primary flex-shrink-0">
                  <img
                    src={counselorImage}
                    alt="Atul - Clinical Psychologist"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-center md:text-left text-accent-foreground">
                  <h3 className="font-serif text-2xl md:text-3xl font-bold mb-1">
                    Hi, I'm Atul
                  </h3>
                  <p className="text-primary font-medium mb-1">
                    Clinical Psychologist | Career Counselor
                  </p>
                  <p className="text-accent-foreground/80 text-sm">
                    M.A. Clinical Psychology (2021)
                  </p>
                </div>
              </div>

              <div className="mt-8 space-y-3 text-accent-foreground">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <span>atul@decodeminds.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>Nashik, Maharashtra, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Credentials */}
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                Why Choose <span className="text-gradient">Decode Minds?</span>
              </h2>
              <p className="text-muted-foreground text-lg">
                Professional guidance backed by clinical expertise and a genuine 
                passion for helping students and individuals discover their true potential.
              </p>
            </div>

            <div className="grid gap-6">
              {credentials.map((credential, index) => (
                <div
                  key={credential.title}
                  className="card-elevated p-5 flex items-start gap-4 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-soft-teal flex items-center justify-center flex-shrink-0">
                    <credential.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg text-accent">
                      {credential.title}
                    </h4>
                    <p className="text-muted-foreground">{credential.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
