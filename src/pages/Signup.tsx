import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Eye, EyeOff, Lock, Mail, User, ArrowRight, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next";

export default function Signup() {
    const { t } = useTranslation();
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        confirmPassword: "",
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [acceptTerms, setAcceptTerms] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    const { toast } = useToast();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const validatePassword = (password: string) => {
        return password.length >= 8;
    };

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Validation
        if (!formData.fullName || !formData.email || !formData.password || !formData.confirmPassword) {
            toast({
                title: "Error",
                description: "Please fill in all fields",
                variant: "destructive",
            });
            setIsLoading(false);
            return;
        }

        if (!validatePassword(formData.password)) {
            toast({
                title: "Weak Password",
                description: "Password must be at least 8 characters long",
                variant: "destructive",
            });
            setIsLoading(false);
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            toast({
                title: "Password Mismatch",
                description: "Passwords do not match",
                variant: "destructive",
            });
            setIsLoading(false);
            return;
        }

        if (!acceptTerms) {
            toast({
                title: "Terms Required",
                description: "Please accept the terms and conditions",
                variant: "destructive",
            });
            setIsLoading(false);
            return;
        }

        // Simulate API call
        setTimeout(() => {
            // Store auth state
            localStorage.setItem("isAuthenticated", "true");
            localStorage.setItem("userEmail", formData.email);
            localStorage.setItem("userName", formData.fullName);

            toast({
                title: "Account Created!",
                description: "Welcome to your personal space.",
            });

            // Navigate to personal space
            navigate("/personal-space");
            setIsLoading(false);
        }, 1500);
    };

    const passwordStrength = formData.password.length >= 8 ? "strong" : formData.password.length >= 6 ? "medium" : "weak";

    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-secondary/5 via-white to-primary/5">
            <Header />

            <section className="flex-grow flex items-center justify-center py-12 px-4">
                <div className="w-full max-w-6xl grid md:grid-cols-2 gap-12 items-center">
                    {/* Left Side - Branding */}
                    <div className="hidden md:block space-y-8 animate-fade-in">
                        <div className="space-y-4">
                            <div className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-semibold">
                                Get Started Today
                            </div>
                            <h1 className="font-serif text-5xl lg:text-6xl font-bold text-accent leading-tight">
                                Begin Your
                                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary mt-2">
                                    Transformation
                                </span>
                            </h1>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Create your account to unlock personalized assessments, track your progress, and access expert guidance tailored to your needs.
                            </p>
                        </div>

                        {/* Benefits */}
                        <div className="space-y-4 pt-8">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                                    <Check className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-accent mb-1">Personalized Assessments</h4>
                                    <p className="text-sm text-muted-foreground">Access age-appropriate tests designed by experts</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0 mt-1">
                                    <Check className="w-5 h-5 text-secondary" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-accent mb-1">Progress Tracking</h4>
                                    <p className="text-sm text-muted-foreground">Monitor development and growth over time</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-1">
                                    <Check className="w-5 h-5 text-accent" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-accent mb-1">Expert Insights</h4>
                                    <p className="text-sm text-muted-foreground">Get detailed reports and recommendations</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Signup Form */}
                    <div className="animate-fade-in-up">
                        <Card className="border-border/40 shadow-2xl rounded-3xl overflow-hidden bg-white/90 backdrop-blur-sm">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-secondary via-primary to-accent" />

                            <CardHeader className="space-y-2 pb-8 pt-10">
                                <CardTitle className="font-serif text-3xl text-accent">
                                    {t("auth.signupTitle")}
                                </CardTitle>
                                <CardDescription className="text-base">
                                    {t("auth.signupSub")}
                                </CardDescription>
                            </CardHeader>

                            <CardContent className="space-y-6 pb-10">
                                <form onSubmit={handleSignup} className="space-y-5">
                                    {/* Full Name Field */}
                                    <div className="space-y-2">
                                        <Label htmlFor="fullName" className="text-sm font-semibold text-accent">
                                            {t("auth.name")}
                                        </Label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                            <Input
                                                id="fullName"
                                                name="fullName"
                                                type="text"
                                                placeholder="John Doe"
                                                value={formData.fullName}
                                                onChange={handleChange}
                                                className="pl-11 h-12 rounded-xl border-border/50 focus:border-secondary transition-colors"
                                                required
                                            />
                                        </div>
                                    </div>

                                    {/* Email Field */}
                                    <div className="space-y-2">
                                        <Label htmlFor="email" className="text-sm font-semibold text-accent">
                                            {t("auth.email")}
                                        </Label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                            <Input
                                                id="email"
                                                name="email"
                                                type="email"
                                                placeholder="you@example.com"
                                                value={formData.email}
                                                onChange={handleChange}
                                                className="pl-11 h-12 rounded-xl border-border/50 focus:border-secondary transition-colors"
                                                required
                                            />
                                        </div>
                                    </div>

                                    {/* Password Field */}
                                    <div className="space-y-2">
                                        <Label htmlFor="password" className="text-sm font-semibold text-accent">
                                            {t("auth.password")}
                                        </Label>
                                        <div className="relative">
                                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                            <Input
                                                id="password"
                                                name="password"
                                                type={showPassword ? "text" : "password"}
                                                placeholder="••••••••"
                                                value={formData.password}
                                                onChange={handleChange}
                                                className="pl-11 pr-11 h-12 rounded-xl border-border/50 focus:border-secondary transition-colors"
                                                required
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-accent transition-colors"
                                            >
                                                {showPassword ? (
                                                    <EyeOff className="w-5 h-5" />
                                                ) : (
                                                    <Eye className="w-5 h-5" />
                                                )}
                                            </button>
                                        </div>
                                        {formData.password && (
                                            <div className="flex items-center gap-2 mt-2">
                                                <div className="flex-1 h-1.5 bg-border rounded-full overflow-hidden">
                                                    <div
                                                        className={`h-full transition-all duration-300 ${passwordStrength === "strong"
                                                            ? "w-full bg-green-500"
                                                            : passwordStrength === "medium"
                                                                ? "w-2/3 bg-yellow-500"
                                                                : "w-1/3 bg-red-500"
                                                            }`}
                                                    />
                                                </div>
                                                <span className={`text-xs font-medium ${passwordStrength === "strong"
                                                    ? "text-green-600"
                                                    : passwordStrength === "medium"
                                                        ? "text-yellow-600"
                                                        : "text-red-600"
                                                    }`}>
                                                    {passwordStrength === "strong" ? "Strong" : passwordStrength === "medium" ? "Medium" : "Weak"}
                                                </span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Confirm Password Field */}
                                    <div className="space-y-2">
                                        <Label htmlFor="confirmPassword" className="text-sm font-semibold text-accent">
                                            Confirm Password
                                        </Label>
                                        <div className="relative">
                                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                            <Input
                                                id="confirmPassword"
                                                name="confirmPassword"
                                                type={showConfirmPassword ? "text" : "password"}
                                                placeholder="••••••••"
                                                value={formData.confirmPassword}
                                                onChange={handleChange}
                                                className="pl-11 pr-11 h-12 rounded-xl border-border/50 focus:border-secondary transition-colors"
                                                required
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-accent transition-colors"
                                            >
                                                {showConfirmPassword ? (
                                                    <EyeOff className="w-5 h-5" />
                                                ) : (
                                                    <Eye className="w-5 h-5" />
                                                )}
                                            </button>
                                        </div>
                                    </div>

                                    {/* Terms Checkbox */}
                                    <div className="flex items-start gap-3 pt-2">
                                        <Checkbox
                                            id="terms"
                                            checked={acceptTerms}
                                            onCheckedChange={(checked) => setAcceptTerms(checked as boolean)}
                                            className="mt-1"
                                        />
                                        <label htmlFor="terms" className="text-sm text-muted-foreground leading-relaxed cursor-pointer">
                                            I agree to the{" "}
                                            <Link to="/terms" className="text-primary hover:text-primary/80 font-medium">
                                                Terms & Conditions
                                            </Link>{" "}
                                            and{" "}
                                            <Link to="/privacy" className="text-primary hover:text-primary/80 font-medium">
                                                Privacy Policy
                                            </Link>
                                        </label>
                                    </div>

                                    {/* Submit Button */}
                                    <Button
                                        type="submit"
                                        disabled={isLoading}
                                        className="w-full h-12 rounded-xl bg-secondary hover:bg-secondary/90 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 group"
                                    >
                                        {isLoading ? (
                                            <span className="flex items-center gap-2">
                                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                Creating account...
                                            </span>
                                        ) : (
                                            <span className="flex items-center gap-2">
                                                {t("auth.signupBtn")}
                                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                            </span>
                                        )}
                                    </Button>
                                </form>

                                {/* Divider */}
                                <div className="relative">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-border/50" />
                                    </div>
                                    <div className="relative flex justify-center text-sm">
                                        <span className="px-4 bg-white text-muted-foreground">
                                            Already have an account?
                                        </span>
                                    </div>
                                </div>

                                {/* Login Link */}
                                <div className="text-center">
                                    <Link to="/login" >
                                        <Button
                                            variant="outline"
                                            className="w-full h-12 rounded-xl border-2 border-border/50 hover:border-secondary hover:bg-secondary/5 font-semibold transition-all duration-300"
                                        >
                                            Sign In Instead
                                        </Button>
                                    </Link>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Mobile Benefits */}
                        <div className="md:hidden mt-8 text-center space-y-2">
                            <p className="text-sm text-muted-foreground">
                                ✓ Personalized Assessments • ✓ Progress Tracking • ✓ Expert Insights
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
