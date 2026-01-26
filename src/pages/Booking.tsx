import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Calendar, Clock, CheckCircle2, Phone, Mail } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const packages = [
    {
        id: "student",
        title: "Student Career Guidance",
        price: "₹3,500",
        duration: "90 minutes",
        includes: [
            "Career Guidance Session",
            "Holland Codes Assessment",
            "Aptitude Test",
            "Detailed PDF Report",
            "Follow-up Email Support",
        ],
    },
    {
        id: "counseling",
        title: "Personal Counseling",
        price: "₹2,500",
        duration: "60 minutes",
        includes: [
            "One-on-One Session",
            "Personalized Action Plan",
            "Session Notes",
            "Email Follow-up",
        ],
    },
    {
        id: "exam-anxiety",
        title: "Exam Anxiety Program",
        price: "₹8,000",
        duration: "4-6 sessions",
        includes: [
            "4-6 Counseling Sessions",
            "Stress Management Techniques",
            "Study Skills Training",
            "Performance Psychology",
            "Ongoing Support",
        ],
    },
];

export default function Booking() {
    const [userType, setUserType] = useState("");
    const [selectedPackage, setSelectedPackage] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [message, setMessage] = useState("");
    const { toast } = useToast();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Basic validation
        if (!name || !email || !phone || !userType || !selectedPackage) {
            toast({
                title: "Missing Information",
                description: "Please fill in all required fields",
                variant: "destructive",
            });
            return;
        }

        // Success message
        toast({
            title: "Booking Request Received!",
            description: "We'll contact you within 24 hours to confirm your appointment.",
        });

        // Reset form
        setName("");
        setEmail("");
        setPhone("");
        setUserType("");
        setSelectedPackage("");
        setMessage("");
    };

    return (
        <div className="min-h-screen">
            <Header />

            {/* Hero Section */}
            <section className="pt-20 pb-8 md:pt-24 md:pb-10 bg-gradient-to-br from-soft-teal via-background to-soft-orange min-h-[40vh] flex items-center">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center">
                        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
                            Book Your <span className="text-highlight">Session</span>
                        </h1>
                        <p className="text-base sm:text-lg md:text-xl text-muted-foreground">
                            Take the first step towards clarity. Schedule a one-on-one session with Atul
                        </p>
                    </div>
                </div>
            </section>

            {/* Packages Section */}
            <section className="py-12 sm:py-16 md:py-20">
                <div className="container mx-auto px-4">
                    <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-12 text-center">
                        Choose Your <span className="text-highlight">Package</span>
                    </h2>

                    <div className="grid md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto mb-12 sm:mb-16">
                        {packages.map((pkg, index) => (
                            <div
                                key={pkg.id}
                                className={`card-elevated p-6 sm:p-8 cursor-pointer transition-all animate-fade-in ${selectedPackage === pkg.id ? "ring-2 ring-primary" : ""
                                    }`}
                                style={{ animationDelay: `${index * 0.1}s` }}
                                onClick={() => setSelectedPackage(pkg.id)}
                            >
                                <div className="flex items-start justify-between mb-4">
                                    <h3 className="font-serif text-xl sm:text-2xl font-bold">{pkg.title}</h3>
                                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedPackage === pkg.id ? "border-primary bg-primary" : "border-border"
                                        }`}>
                                        {selectedPackage === pkg.id && (
                                            <CheckCircle2 className="w-4 h-4 text-primary-foreground" />
                                        )}
                                    </div>
                                </div>

                                <div className="text-3xl font-bold text-primary mb-2">{pkg.price}</div>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                                    <Clock className="w-4 h-4" />
                                    {pkg.duration}
                                </div>

                                <div className="space-y-2">
                                    {pkg.includes.map((item) => (
                                        <div key={item} className="flex items-start gap-2">
                                            <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                                            <span className="text-sm">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Booking Form */}
                    <div className="max-w-2xl mx-auto">
                        <div className="card-elevated p-6 sm:p-8 md:p-10">
                            <h3 className="font-serif text-xl sm:text-2xl font-bold mb-6">Your Details</h3>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label className="text-sm font-medium mb-2 block">Full Name *</label>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Enter your full name"
                                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm sm:text-base"
                                        required
                                    />
                                </div>

                                <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                                    <div>
                                        <label className="text-sm font-medium mb-2 block">Email *</label>
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="your@email.com"
                                            className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm sm:text-base"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium mb-2 block">Phone *</label>
                                        <input
                                            type="tel"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            placeholder="+91 98765 43210"
                                            className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm sm:text-base"
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="text-sm font-medium mb-2 block">I am a... *</label>
                                    <Select value={userType} onValueChange={setUserType}>
                                        <SelectTrigger className="rounded-xl">
                                            <SelectValue placeholder="Select your profile" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="student">Student (Class 8-12)</SelectItem>
                                            <SelectItem value="college">College Student</SelectItem>
                                            <SelectItem value="parent">Parent</SelectItem>
                                            <SelectItem value="professional">Working Professional</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div>
                                    <label className="text-sm font-medium mb-2 block">Message (Optional)</label>
                                    <textarea
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        placeholder="Tell us about your needs or any specific concerns..."
                                        rows={4}
                                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-sm sm:text-base resize-none"
                                    />
                                </div>

                                <div className="flex items-start gap-2">
                                    <Checkbox id="terms" required />
                                    <label htmlFor="terms" className="text-sm text-muted-foreground">
                                        I agree to the terms and conditions and privacy policy
                                    </label>
                                </div>

                                <Button
                                    type="submit"
                                    className="btn-primary rounded-full w-full py-5 sm:py-6 text-base sm:text-lg"
                                >
                                    Confirm Booking
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Info */}
            <section className="py-12 sm:py-16 md:py-20 bg-muted/30">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center">
                        <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold mb-6">
                            Prefer to Talk First?
                        </h3>
                        <p className="text-sm sm:text-base text-muted-foreground mb-8">
                            Feel free to reach out directly. We're here to answer any questions you may have.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
                            <a href="tel:+919876543210" className="flex items-center gap-2 justify-center text-sm sm:text-base">
                                <Phone className="w-5 h-5 text-primary" />
                                <span>+91 98765 43210</span>
                            </a>
                            <a href="mailto:connectdecodeminds@gmail.com" className="flex items-center gap-2 justify-center text-sm sm:text-base">
                                <Mail className="w-5 h-5 text-primary" />
                                <span>connectdecodeminds@gmail.com</span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
