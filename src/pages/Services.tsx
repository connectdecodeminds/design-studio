
import { ArrowRight, Brain, GraduationCap, Heart, Coins, Baby, Users, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Services() {
  const { t } = useTranslation();

  const serviceCategories = [
    {
      title: t("servicesPage.cat1"),
      description: t("servicesPage.cat1Desc"),
      color: "primary",
      icon: GraduationCap,
      subcategories: [
        {
          title: "Early Childhood Development (Ages 1-5)",
          items: ["Developmental Milestone Assessment", "Play Therapy & Behavioral Foundation", "Positive Parenting Coaching"],
        },
        {
          title: "Primary School Support (Ages 6-12)",
          items: ["Emotional Intelligence (EQ) for Kids", "Academic Interest Discovery", "Social Skills Building"],
        },
        {
          title: "Secondary School Guidance (Ages 13-15)",
          items: ["Stream Selection & Subject Choice", "Psychometric Profiling (Aptitude & Interest)", "Study Habits & Exam Anxiety Management"],
        },
        {
          title: "Higher Secondary Planning (Ages 16-18)",
          items: ["Career Path Mapping & Entrance Exam Strategy", "Adolescent Counseling (Identity & Focus)", "College Application Guidance"],
        },
        {
          title: "Higher Education & Early Career",
          items: ["Graduation & Post-Graduation", "Specialization Checks", "Campus to Corporate Transition", "Profile Building for Study Abroad"],
        },
      ],
    },
    {
      title: t("servicesPage.cat2"),
      description: t("servicesPage.cat2Desc"),
      color: "accent",
      icon: Heart,
      subcategories: [
        {
          title: "Clinical & Mental Wellness",
          items: ["Stress & Anxiety Management", "Depression Counseling", "Cognitive Behavioral Techniques"],
        },
        {
          title: "Emotional & Social Wellness",
          items: ["Anger Management", "Overcoming Social Phobia/Shyness", "Building Resilience & Self-Esteem"],
        },
        {
          title: "Relationship & Family Harmony",
          items: ["Pre-Marital Compatibility", "Marital Counseling", "Family Conflict Resolution"],
        },
      ],
    },
    {
      title: t("servicesPage.cat3"),
      description: t("servicesPage.cat3Desc"),
      color: "secondary",
      icon: Coins,
      subcategories: [
        {
          title: "Financial Psychology",
          items: ["Money Mindset Coaching", "Financial Stress Counseling", "Overcoming Scarcity Mindsets"],
        },
        {
          title: "Wealth Planning",
          items: ["Investment Planning", "Retirement Strategy", "Financial Goal Alignment"],
        },
      ],
    },
    {
      title: t("servicesPage.cat4"),
      description: t("servicesPage.cat4Desc"),
      color: "primary",
      icon: Baby,
      subcategories: [
        {
          title: "Parenting & Developmental Coaching",
          items: ["Guidance on positive reinforcement", "Handling tantrums", "Ensuring key emotional milestones"],
        },
        {
          title: "Child Guidance & Behavior",
          items: ["Focusing on focus and discipline", "Social confidence", "Nurturing Emotional Intelligence"],
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-12 md:pt-32 md:pb-16 bg-gradient-to-br from-soft-teal/20 via-background to-soft-orange/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              {t("servicesPage.heroTitle")}
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground">
              {t("servicesPage.heroDesc")}
            </p>
          </div>
        </div>
      </section>

      {/* Services Content */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 max-w-5xl mx-auto">
            {serviceCategories.map((category, index) => (
              <div key={category.title} className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-border/50 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4 mb-8">
                  <div className={`p-3 rounded-2xl ${category.color === 'primary' ? 'bg-primary/10 text-primary' :
                    category.color === 'secondary' ? 'bg-secondary/10 text-secondary' :
                      'bg-accent/10 text-accent'
                    }`}>
                    <category.icon className="w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="font-serif text-xl sm:text-2xl font-bold mb-2">{category.title}</h2>
                    <p className="text-muted-foreground text-lg">{category.description}</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-8">
                  {category.subcategories.map((sub) => (
                    <div key={sub.title} className="space-y-3">
                      <h3 className="font-bold text-base text-gray-800 border-l-4 border-primary pl-3">{sub.title}</h3>
                      <ul className="space-y-2">
                        {sub.items.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                            <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-gray-100 flex justify-end">
                  <Link to="/booking">
                    <Button className="rounded-full">
                      {t("common.bookCall")} <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50 text-accent border-t border-border/50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-6">{t("servicesPage.readyTitle")}</h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            {t("servicesPage.readyDesc")}
          </p>
          <Link to="/booking">
            <Button size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-white font-semibold px-10 py-7 text-lg shadow-lg hover:shadow-xl transition-all">
              {t("common.bookCall")}
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
