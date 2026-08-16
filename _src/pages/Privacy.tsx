import { Helmet } from "react-helmet-async";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, FileText, Lock, UserCheck, Baby, Mail } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Privacy() {
    const { t } = useTranslation();

    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-secondary/5 via-white to-primary/5 font-sans">
            <Helmet>
                <title>{t("privacyPage.pageTitle")}</title>
                <meta name="description" content={t("privacyPage.pageDescription")} />
            </Helmet>
            <Header />

            <main className="flex-grow py-24 px-4">
                <div className="container mx-auto max-w-4xl animate-fade-in-up">
                    <div className="text-center mb-12 space-y-4">
                        <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-2xl mb-4">
                            <Shield className="w-8 h-8 text-primary" />
                        </div>
                        <h1 className="font-serif text-4xl md:text-5xl font-bold text-accent">
                            {t("privacyPage.title")}
                        </h1>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            {t("privacyPage.subtitle")}
                        </p>
                    </div>

                    <Card className="border-border/40 shadow-2xl rounded-3xl overflow-hidden bg-white/90 backdrop-blur-sm relative">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-secondary via-primary to-accent" />

                        <CardContent className="p-8 md:p-12 space-y-12">
                            {/* Section 1 */}
                            <section className="flex gap-4 md:gap-6">
                                <div className="flex-shrink-0 mt-1">
                                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                        <FileText className="w-5 h-5 text-primary" />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <h2 className="font-serif text-2xl font-bold text-accent">
                                        {t("privacyPage.section1Title")}
                                    </h2>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {t("privacyPage.section1Desc")}
                                    </p>
                                </div>
                            </section>

                            {/* Section 2 */}
                            <section className="flex gap-4 md:gap-6">
                                <div className="flex-shrink-0 mt-1">
                                    <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center">
                                        <UserCheck className="w-5 h-5 text-secondary" />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <h2 className="font-serif text-2xl font-bold text-accent">
                                        {t("privacyPage.section2Title")}
                                    </h2>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {t("privacyPage.section2Desc")}
                                    </p>
                                    <ul className="grid sm:grid-cols-2 gap-3 text-muted-foreground">
                                        <li className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-secondary" /> {t("privacyPage.section2List1")}
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-secondary" /> {t("privacyPage.section2List2")}
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-secondary" /> {t("privacyPage.section2List3")}
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-secondary" /> {t("privacyPage.section2List4")}
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-secondary" /> {t("privacyPage.section2List5")}
                                        </li>
                                    </ul>
                                </div>
                            </section>

                            {/* Section 3 */}
                            <section className="flex gap-4 md:gap-6">
                                <div className="flex-shrink-0 mt-1">
                                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                                        <Lock className="w-5 h-5 text-accent" />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <h2 className="font-serif text-2xl font-bold text-accent">
                                        {t("privacyPage.section3Title")}
                                    </h2>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {t("privacyPage.section3Desc")}
                                    </p>
                                </div>
                            </section>

                            {/* Section 4 */}
                            <section className="flex gap-4 md:gap-6">
                                <div className="flex-shrink-0 mt-1">
                                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                                        <UserCheck className="w-5 h-5 text-primary" />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <h2 className="font-serif text-2xl font-bold text-accent">
                                        {t("privacyPage.section4Title")}
                                    </h2>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {t("privacyPage.section4Desc")}
                                    </p>
                                    <ul className="grid sm:grid-cols-2 gap-3 text-muted-foreground">
                                        <li className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-primary" /> {t("privacyPage.section4List1")}
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-primary" /> {t("privacyPage.section4List2")}
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-primary" /> {t("privacyPage.section4List3")}
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-primary" /> {t("privacyPage.section4List4")}
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-primary" /> {t("privacyPage.section4List5")}
                                        </li>
                                    </ul>
                                </div>
                            </section>

                            {/* Section 5 */}
                            <section className="flex gap-4 md:gap-6">
                                <div className="flex-shrink-0 mt-1">
                                    <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center">
                                        <Baby className="w-5 h-5 text-secondary" />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <h2 className="font-serif text-2xl font-bold text-accent">
                                        {t("privacyPage.section5Title")}
                                    </h2>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {t("privacyPage.section5Desc")}
                                    </p>
                                </div>
                            </section>

                            {/* Section 6 */}
                            <section className="flex gap-4 md:gap-6 p-6 md:p-8 bg-muted/30 rounded-2xl border border-border/50">
                                <div className="flex-shrink-0 mt-1">
                                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                                        <Mail className="w-5 h-5 text-primary" />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <h2 className="font-serif text-2xl font-bold text-accent">
                                        {t("privacyPage.section6Title")}
                                    </h2>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {t("privacyPage.section6Desc")}
                                    </p>
                                    <a
                                        href="mailto:connectdecodeminds@gmail.com"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center text-primary hover:text-primary/80 font-medium text-lg mt-2 transition-colors"
                                    >
                                        connectdecodeminds@gmail.com
                                    </a>
                                </div>
                            </section>
                        </CardContent>
                    </Card>
                </div>
            </main>

            <Footer />
        </div>
    );
}
