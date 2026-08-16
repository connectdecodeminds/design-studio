
import React from 'react';
import { Helmet } from "react-helmet-async";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useTranslation } from "react-i18next";

const Terms = () => {
    const { t } = useTranslation();

    return (
        <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
            <Helmet>
                <title>Terms &amp; Conditions | Client Agreement &amp; Informed Consent — Decode Minds</title>
                <meta name="description" content="Read Decode Minds\u2019 full client service agreement, informed consent terms, cancellation policy, and confidentiality guidelines for all counselling and psychometric services." />
            </Helmet>
            <Header />
            <main className="container mx-auto px-4 py-8 pt-24">
                <h1 className="text-2xl font-bold mb-8 text-center text-primary">Terms &amp; Conditions — Client Service Agreement</h1>

                <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-1">
                    <Card>
                        <CardHeader>
                            <CardTitle>{t("termsPage.agreementTitle")}</CardTitle>
                        </CardHeader>
                        <CardContent className="prose max-w-none dark:prose-invert">
                            <p className="text-sm text-muted-foreground mb-4">
                                Practice Name: Decode Minds<br />
                                Location: M-15, Business Square, Canada Corner, Nashik, Maharashtra, India
                            </p>

                            <h3>1. Nature of Services</h3>
                            <p>Decode Minds provides consultation services in three distinct areas:</p>
                            <ul>
                                <li><strong>Expert Counselling:</strong> Psychotherapeutic support for stress, anxiety, depression, and relationship issues. This is a supportive process designed to improve mental well-being. It is not a substitute for psychiatric medication or emergency medical intervention.</li>
                                <li><strong>Career Guidance:</strong> Educational counselling, psychometric testing, and career mapping. These services provide recommendations based on standard assessment tools. They do not guarantee admission to specific institutions or employment offers.</li>
                            </ul>

                            <h3>2. Medical & Emergency Disclaimer</h3>
                            <ul>
                                <li><strong>Non-Emergency Service:</strong> Decode Minds is not an emergency service. If you or the person you are consulting for is feeling suicidal, homicidal, or experiencing a medical emergency, please visit the nearest hospital or contact a crisis helpline immediately.</li>
                                <li><strong>No Medical Treatment:</strong> While the experts at Decode Minds are certified psychologists, the services provided online or in counselling settings do not include prescribing medication. If medication is required, a referral to a Psychiatrist will be provided.</li>
                            </ul>



                            <h3>4. Confidentiality & Privacy</h3>
                            <p>Your privacy is our priority. All information shared during sessions, including intake forms and psychometric reports, will be kept strictly confidential, with the following legal exceptions:</p>
                            <ul>
                                <li><strong>Harm to Self or Others:</strong> If there is a perceived imminent threat of harm to the Client or another person, the Practitioner is legally and ethically bound to report this to appropriate family members or authorities.</li>
                                <li><strong>Child Protection:</strong> If there is disclosure or suspicion of child abuse or neglect.</li>
                                <li><strong>Legal Order:</strong> If disclosure is required by a court of law.</li>
                            </ul>

                            <h3>5. Sessions, Cancellations & Lateness</h3>
                            <ul>
                                <li><strong>Session Duration:</strong> Standard sessions last for 45-60 minutes. Discovery calls are strictly 15 minutes.</li>
                                <li><strong>Lateness:</strong> If the Client is late, the session will still end at the scheduled time to respect the next client’s booking.</li>
                                <li><strong>Cancellation Policy:</strong> Cancellations or rescheduling requests must be made at least 24 hours in advance. Cancellations made within 24 hours of the session time will be charged at 100% of the session fee. "No-shows" are non-refundable.</li>
                            </ul>

                            <h3>6. Psychometric Assessments</h3>
                            <ul>
                                <li><strong>Validity:</strong> The results of career and personality assessments (psychometric tests) are indicative of the Client’s state at the time of testing. Human behavior is dynamic, and results should be interpreted as guidance, not absolute fact.</li>
                                <li><strong>Usage:</strong> These reports are for the personal use of the Client and are not valid for legal or forensic purposes.</li>
                            </ul>

                            <h3>7. Consent for Minors (If applicable)</h3>
                            <p>If the Client is under the age of 18, the parent/guardian grants permission for their child to participate in counselling/career guidance sessions. Specifics of the conversation may be kept confidential to build trust, unless safety is a concern.</p>

                            <h3>8. Limitation of Liability</h3>
                            <p>The Client agrees that Decode Minds shall not be liable for any direct, indirect, incidental, or consequential damages resulting from the use of these services. The Client bears sole responsibility for their life choices, career decisions, and financial actions taken following these sessions.</p>

                            <h3>9. Jurisdiction</h3>
                            <p>These terms are governed by the laws of India. Any disputes arising out of this agreement shall be subject to the exclusive jurisdiction of the courts in Nashik, Maharashtra.</p>
                        </CardContent>
                    </Card>


                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Terms;
