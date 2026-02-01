
import { useState } from "react";
import { Play, Star, Quote } from "lucide-react";
import { cn } from "@/lib/utils";

const testimonials = [
    {
        id: 1,
        name: "Dr. Arvinder Singh",
        role: "Clinical Psychologist",
        content: "The Decode Minds approach is truly revolutionary in how it blends psychology with practical life strategy. It's not just counseling; it's a roadmap to potential.",
        videoUrl: "https://videos.pexels.com/video-files/3195394/3195394-uhd_2560_1440_25fps.mp4",
        thumbnail: "https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg",
        rating: 5
    },
    {
        id: 2,
        name: "Meera Deshmukh",
        role: "Parent",
        content: "Understanding my child's behavior through their scientific framework changed our home dynamic completely. We are more connected than ever.",
        videoUrl: "https://videos.pexels.com/video-files/4099301/4099301-uhd_2560_1440_25fps.mp4",
        thumbnail: "https://images.pexels.com/photos/4260325/pexels-photo-4260325.jpeg",
        rating: 5
    },
    {
        id: 3,
        name: "Rahul Khanna",
        role: "Investor",
        content: "The financial wellness section helped me overcome my deep-seated anxiety about money. Combining psychology with investment is genius.",
        videoUrl: "https://videos.pexels.com/video-files/5920743/5920743-uhd_2560_1440_25fps.mp4",
        thumbnail: "https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg",
        rating: 5
    }
];

import { useTranslation } from "react-i18next";

export function VideoTestimonials() {
    const { t } = useTranslation();
    const [activeVideo, setActiveVideo] = useState<number | null>(null);

    return (
        <section className="py-24 bg-gray-50 overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-accent">
                        {t("videoTestimonials.title")}
                    </h2>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                        {t("videoTestimonials.subtitle")}
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {testimonials.map((t) => (
                        <div
                            key={t.id}
                            className="bg-white rounded-3xl overflow-hidden shadow-card border border-border/50 hover:shadow-elevated transition-all duration-300 group flex flex-col h-full"
                        >
                            {/* Video/Thumbnail Container */}
                            <div className="relative aspect-video overflow-hidden bg-black">
                                {activeVideo === t.id ? (
                                    <video
                                        src={t.videoUrl}
                                        className="w-full h-full object-cover"
                                        autoPlay
                                        controls
                                        onPause={() => setActiveVideo(null)}
                                    />
                                ) : (
                                    <>
                                        <img
                                            src={t.thumbnail}
                                            alt={t.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                                            <button
                                                onClick={() => setActiveVideo(t.id)}
                                                className="w-16 h-16 rounded-full bg-white/90 backdrop-blur-sm shadow-xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300"
                                            >
                                                <Play className="w-8 h-8 ml-1 fill-current" />
                                            </button>
                                        </div>
                                    </>
                                )}
                            </div>

                            {/* Content */}
                            <div className="p-8 flex flex-col flex-grow">
                                <div className="flex gap-1 mb-4">
                                    {[...Array(t.rating)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                    ))}
                                </div>

                                <div className="relative mb-6">
                                    <Quote className="absolute -top-4 -left-4 w-8 h-8 text-primary/10 -z-10" />
                                    <p className="text-muted-foreground italic leading-relaxed">
                                        "{t.content}"
                                    </p>
                                </div>

                                <div className="mt-auto pt-6 border-t border-gray-100 flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-primary font-bold">
                                        {t.name[0]}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-base text-accent">{t.name}</h4>
                                        <p className="text-sm text-primary font-medium">{t.role}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
