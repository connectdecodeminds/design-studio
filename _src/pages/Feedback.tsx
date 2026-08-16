import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
    PenTool, Video, Gift, Upload, Shield
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Feedback() {
    const { t } = useTranslation();
    const [feedbackType, setFeedbackType] = useState<"written" | "video">("written");
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const values = Object.fromEntries(formData.entries());
        values.formType = "testimonial_feedback";
        values.feedbackType = feedbackType; // "written" or "video"

        try {
            const apiUrl = import.meta.env.PROD
                ? '/mail.php'
                : 'http://localhost:3000/api/send-booking';

            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(values),
            });

            if (!response.ok) {
                throw new Error('Server error');
            }

            setIsSubmitted(true);
            toast({
                title: "Feedback Submitted!",
                description: "We will be in touch shortly with your gift.",
                className: "bg-green-50 border-green-200 text-green-800",
            });
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to submit feedback. Please try again.",
                variant: "destructive",
            });
        }
    };

    if (isSubmitted) {
        return (
            <div className="min-h-screen bg-background">
                <Header />
                <main className="container mx-auto px-4 py-24 md:py-32">
                    <div className="max-w-2xl mx-auto text-center space-y-8 animate-fade-in">
                        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Gift className="w-12 h-12 text-green-600 animate-bounce" />
                        </div>
                        <h1 className="font-serif text-4xl font-bold text-accent">Thank You!</h1>
                        <p className="text-xl text-muted-foreground">
                            Your story helps us light the way for others.
                        </p>

                        <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-border/50 mt-12">
                            <div className="space-y-6">
                                <div className="p-6 bg-primary/5 rounded-xl border border-primary/10">
                                    <Gift className="w-10 h-10 text-primary mx-auto mb-4" />
                                    <h3 className="font-bold text-lg mb-2">A Surprise Gift Awaits!</h3>
                                    <p className="text-sm text-muted-foreground">
                                        Thank you for sharing your valuable feedback. Our team will shortly share a surprise gift on your Email/Whatsapp.
                                    </p>
                                </div>
                                <Link to="/" className="w-full block">
                                    <Button className="btn-primary w-full rounded-full h-12 text-lg">
                                        Return to Home
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            <Header />

            <main className="container mx-auto px-4 py-24 md:py-32">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-accent mb-4">
                            {t("feedback.title")}
                        </h1>
                        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                            {t("feedback.subtitle")}
                        </p>
                    </div>

                    <div className="bg-white rounded-[2.5rem] p-6 md:p-12 shadow-xl border border-border/50">
                        {/* Feedback Type Toggle */}
                        <div className="flex justify-center gap-4 mb-12">
                            <button
                                onClick={() => setFeedbackType("written")}
                                className={cn(
                                    "flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 border-2 font-semibold",
                                    feedbackType === "written"
                                        ? "border-primary bg-primary/5 text-primary"
                                        : "border-transparent hover:bg-muted text-muted-foreground"
                                )}
                            >
                                <PenTool className="w-4 h-4" />
                                Written Review
                            </button>
                            <button
                                onClick={() => setFeedbackType("video")}
                                className={cn(
                                    "flex items-center gap-2 px-6 py-3 rounded-full transition-all duration-300 border-2 font-semibold",
                                    feedbackType === "video"
                                        ? "border-secondary bg-secondary/5 text-secondary"
                                        : "border-transparent hover:bg-muted text-muted-foreground"
                                )}
                            >
                                <Video className="w-4 h-4" />
                                Video Message
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-12">
                            {/* Section 1: Basic Info */}
                            <div className="space-y-6">
                                <h3 className="text-lg font-bold border-b pb-2">1. About You (Optional)</h3>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label htmlFor="name">Name / Initials</Label>
                                        <Input id="name" name="name" placeholder="E.g., Priya S." className="rounded-xl" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="age">Age</Label>
                                        <Input type="number" id="age" name="age" placeholder="25" className="rounded-xl" min="0" max="100" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="type">Type of Counselling</Label>
                                        <select name="counselingType" className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                                            <option value="">Select type...</option>
                                            <option value="career">Career Guidance</option>
                                            <option value="personal">Personal / Clinical</option>
                                            <option value="relationship">Relationship</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* Section 2: The Feedback */}
                            <div className="space-y-6">
                                <h3 className="text-lg font-bold border-b pb-2">2. Your Journey</h3>

                                {feedbackType === "written" ? (
                                    <div className="space-y-6">
                                        <div className="space-y-2">
                                            <Label className="text-base font-semibold">The Challenge</Label>
                                            <p className="text-xs text-muted-foreground mb-2">What was the primary concern or "mental knot" you were facing?</p>
                                            <Textarea name="challenge" placeholder="I felt stuck regarding..." className="rounded-xl min-h-[100px]" required />
                                        </div>
                                        <div className="space-y-2">
                                            <Label className="text-base font-semibold">The Experience</Label>
                                            <p className="text-xs text-muted-foreground mb-2">How would you describe the counselling environment?</p>
                                            <Textarea name="experience" placeholder="The sessions were..." className="rounded-xl min-h-[100px]" required />
                                        </div>
                                        <div className="space-y-2">
                                            <Label className="text-base font-semibold">The Result</Label>
                                            <p className="text-xs text-muted-foreground mb-2">How do you feel now compared to when you started?</p>
                                            <Textarea name="result" placeholder="Today, I feel..." className="rounded-xl min-h-[100px]" required />
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-6 bg-gray-50 p-6 rounded-2xl border border-dashed border-gray-300">
                                        <div className="text-center space-y-4">
                                            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm">
                                                <Video className="w-8 h-8 text-secondary" />
                                            </div>
                                            <h4 className="font-bold">Record Your Message</h4>
                                            <p className="text-sm text-muted-foreground max-w-md mx-auto">
                                                Share your experience in a 30-60 second video. Feel free to speak naturally.
                                            </p>

                                            <div className="bg-white p-4 rounded-xl shadow-sm text-left max-w-md mx-auto border border-border/50">
                                                <p className="font-bold text-xs uppercase text-muted-foreground mb-2">Teleprompter / Script Guide:</p>
                                                <ul className="text-sm space-y-2 list-disc pl-4 text-foreground/80">
                                                    <li>"Hi, I'm [Name], and I reached out because..."</li>
                                                    <li>"The sessions helped me decode..."</li>
                                                    <li>"Today I feel more..."</li>
                                                    <li>"I recommend Decode Minds because..."</li>
                                                </ul>
                                            </div>

                                            <div className="pt-4">
                                                <Button variant="outline" className="rounded-full" type="button">
                                                    <Upload className="mr-2 w-4 h-4" /> Upload Video File
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-8">
                                <div className="space-y-4">
                                    <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10 text-center space-y-3">
                                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
                                            <Gift className="w-6 h-6" />
                                        </div>
                                        <h3 className="font-bold text-lg text-foreground">A Surprise Gift Awaits!</h3>
                                        <p className="text-muted-foreground">
                                            Thank you for sharing valuable feedback. Our team will shortly share a surprise gift on your Email/Whatsapp.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Disclaimer */}
                            <div className="bg-gray-50 p-6 rounded-xl text-xs text-muted-foreground space-y-4 border border-border">
                                <div className="flex items-center space-x-2">
                                    <Checkbox id="terms" required />
                                    <Label htmlFor="terms" className="text-xs leading-relaxed">
                                        I agree to the <Link to="/terms" className="text-primary hover:underline font-semibold">Terms & Conditions</Link> and <Link to="/privacy" className="text-primary hover:underline font-semibold">Privacy Policy</Link>, and I consent to the use of my feedback as outlined below.
                                    </Label>
                                </div>

                                <details className="group">
                                    <summary className="cursor-pointer text-primary font-semibold flex items-center gap-1 hover:underline">
                                        <Shield className="w-3 h-3" /> Read Consent & Disclosure Agreement
                                    </summary>
                                    <div className="mt-3 pl-4 border-l-2 border-primary/20 space-y-2 animate-fade-in">
                                        <p className="font-semibold text-foreground">By submitting this feedback, you acknowledge:</p>
                                        <ul className="list-disc pl-5 space-y-1">
                                            <li><strong>Voluntary Participation:</strong> You are providing this testimonial of your own free will.</li>
                                            <li><strong>Usage Rights:</strong> You grant Decode Minds permission to use this content for promotional and educational purposes.</li>
                                            <li><strong>Right to Withdraw:</strong> You can request removal at any time by contacting support.</li>
                                            <li><strong>Clinical Integrity:</strong> This testimonial is a reflection of personal experience and does not guarantee specific outcomes for others.</li>
                                        </ul>
                                    </div>
                                </details>
                            </div>

                            <Button size="lg" className="w-full rounded-full h-14 text-lg font-bold shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                                {t("feedback.submit")}
                            </Button>
                        </form>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
