import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Lock, Mail, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    const { toast } = useToast();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            // Basic validation
            if (!email || !password) {
                toast({
                    title: "Error",
                    description: "Please fill in all fields",
                    variant: "destructive",
                });
                setIsLoading(false);
                return;
            }

            // Store auth state (in a real app, this would be handled by a proper auth system)
            localStorage.setItem("isAuthenticated", "true");
            localStorage.setItem("userEmail", email);

            toast({
                title: "Welcome back!",
                description: "You have successfully logged in.",
            });

            // Navigate to personal space
            navigate("/personal-space");
            setIsLoading(false);
        }, 1000);
    };

    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-primary/5 via-white to-secondary/5">
            <Header />

            <section className="flex-grow flex items-center justify-center py-12 px-4">
                <div className="w-full max-w-6xl grid md:grid-cols-2 gap-12 items-center">
                    {/* Left Side - Branding */}
                    <div className="hidden md:block space-y-8 animate-fade-in">
                        <div className="space-y-4">
                            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                                {t("auth.loginTitle")}
                            </div>
                            <h1 className="font-serif text-5xl lg:text-6xl font-bold text-accent leading-tight">
                                Continue Your
                                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mt-2">
                                    Journey
                                </span>
                            </h1>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Access your personal space to track progress, view assessments, and continue your path to growth and self-discovery.
                            </p>
                        </div>

                        {/* Decorative Elements */}
                        <div className="space-y-4 pt-8">
                            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/80 backdrop-blur-sm border border-primary/20 shadow-sm">
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                    <span className="text-2xl">🔒</span>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-accent">Secure & Private</h4>
                                    <p className="text-sm text-muted-foreground">Your data is encrypted and protected</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/80 backdrop-blur-sm border border-secondary/20 shadow-sm">
                                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                                    <span className="text-2xl">📊</span>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-accent">Track Progress</h4>
                                    <p className="text-sm text-muted-foreground">Monitor your assessments over time</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Login Form */}
                    <div className="animate-fade-in-up">
                        <Card className="border-border/40 shadow-2xl rounded-3xl overflow-hidden bg-white/90 backdrop-blur-sm">
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent" />

                            <CardHeader className="space-y-2 pb-8 pt-10">
                                <CardTitle className="font-serif text-3xl text-accent">
                                    {t("auth.loginTitle")}
                                </CardTitle>
                                <CardDescription className="text-base">
                                    {t("auth.loginSub")}
                                </CardDescription>
                            </CardHeader>

                            <CardContent className="space-y-6 pb-10">
                                <form onSubmit={handleLogin} className="space-y-5">
                                    {/* Email Field */}
                                    <div className="space-y-2">
                                        <Label htmlFor="email" className="text-sm font-semibold text-accent">
                                            {t("auth.email")}
                                        </Label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                            <Input
                                                id="email"
                                                type="email"
                                                placeholder="you@example.com"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                className="pl-11 h-12 rounded-xl border-border/50 focus:border-primary transition-colors"
                                                required
                                            />
                                        </div>
                                    </div>

                                    {/* Password Field */}
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <Label htmlFor="password" className="text-sm font-semibold text-accent">
                                                {t("auth.password")}
                                            </Label>
                                            <Link
                                                to="/forgot-password"

                                                className="text-sm text-primary hover:text-primary/80 font-medium transition-colors"
                                            >
                                                Forgot?
                                            </Link>
                                        </div>
                                        <div className="relative">
                                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                            <Input
                                                id="password"
                                                type={showPassword ? "text" : "password"}
                                                placeholder="••••••••"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                className="pl-11 pr-11 h-12 rounded-xl border-border/50 focus:border-primary transition-colors"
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
                                    </div>

                                    {/* Submit Button */}
                                    <Button
                                        type="submit"
                                        disabled={isLoading}
                                        className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 group"
                                    >
                                        {isLoading ? (
                                            <span className="flex items-center gap-2">
                                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                Signing in...
                                            </span>
                                        ) : (
                                            <span className="flex items-center gap-2">
                                                {t("auth.loginBtn")}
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
                                            Don't have an account?
                                        </span>
                                    </div>
                                </div>

                                {/* Sign Up Link */}
                                <div className="text-center">
                                    <Link to="/signup" >
                                        <Button
                                            variant="outline"
                                            className="w-full h-12 rounded-xl border-2 border-border/50 hover:border-primary hover:bg-primary/5 font-semibold transition-all duration-300"
                                        >
                                            Create New Account
                                        </Button>
                                    </Link>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Mobile Branding */}
                        <div className="md:hidden mt-8 text-center space-y-4">
                            <p className="text-sm text-muted-foreground">
                                🔒 Secure & Private • 📊 Track Progress
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
