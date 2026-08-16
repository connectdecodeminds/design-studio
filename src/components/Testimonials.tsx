
import { Quote, Star } from "lucide-react";
import { useTranslation } from "react-i18next";

const testimonials = [
    {
        id: 1,
        name: "Ananya Sharma",
        role: "Class 10 Student",
        content: "I was so confused between Science and Commerce. Everyone said take Science for safety, but Decode Minds helped me realize my true strength lies in Economics. Now I am confident!",
        rating: 5
    },
    {
        id: 2,
        name: "Rajesh & Priya Patel",
        role: "Parents of a 9th Grader",
        content: "We were constantly fighting about screen time. The 'Family Digital' assessment opened our eyes. It wasn't just him; it was us too. The practical tips changed our home atmosphere.",
        rating: 5
    },
    {
        id: 3,
        name: "Aryan Mehta",
        role: "JEE Aspirant (Class 11)",
        content: "The pressure of JEE was breaking me. I thought I wasn't working hard enough. The 'Academic Stress' test showed it wasn't lack of effort, but test anxiety. The counseling sessions saved my year.",
        rating: 5
    }
];

export function Testimonials() {
    const { t } = useTranslation();

    return (
        <section className="py-24 bg-gray-50 overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-accent">
                        {t("testimonials.title", "Stories of Change")}
                    </h2>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                        {t("testimonials.subtitle", "Hear from students and families who found their path.")}
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {testimonials.map((testimonial) => (
                        <div
                            key={testimonial.id}
                            className="bg-white rounded-3xl p-8 shadow-card border border-border/50 hover:shadow-elevated transition-all duration-300 flex flex-col h-full relative group hover:-translate-y-1"
                        >
                            <Quote className="w-10 h-10 text-primary/20 mb-6 group-hover:text-primary/40 transition-colors" />

                            <div className="flex gap-1 mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                ))}
                            </div>

                            <p className="text-muted-foreground italic leading-relaxed mb-8 flex-grow">
                                "{testimonial.content}"
                            </p>

                            <div className="flex items-center gap-4 mt-auto pt-6 border-t border-gray-100">
                                <div>
                                    <h4 className="font-bold text-base text-accent">{testimonial.name}</h4>
                                    <p className="text-sm text-primary font-medium">{testimonial.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
