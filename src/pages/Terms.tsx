
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useTranslation } from "react-i18next";

const Terms = () => {
    const { t } = useTranslation();

    return (
        <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
            <Header />
            <main className="container mx-auto px-4 py-8 pt-24">
                <h1 className="text-2xl font-bold mb-8 text-center text-primary">{t("termsPage.title")}</h1>

                <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-1">
                    <Card>
                        <CardHeader>
                            <CardTitle>{t("termsPage.agreementTitle")}</CardTitle>
                        </CardHeader>
                        <CardContent className="prose max-w-none dark:prose-invert">
                            <p className="text-sm text-muted-foreground mb-4">
                                Practice Name: Decode Minds<br />
                                Practitioner: Atul Agrawal<br />
                                Location: Nashik, Maharashtra, India
                            </p>

                            <h3>1. Nature of Services</h3>
                            <p>Decode Minds provides consultation services in three distinct areas:</p>
                            <ul>
                                <li><strong>Clinical Counseling:</strong> Psychotherapeutic support for stress, anxiety, depression, and relationship issues. This is a supportive process designed to improve mental well-being. It is not a substitute for psychiatric medication or emergency medical intervention.</li>
                                <li><strong>Career Guidance:</strong> Educational counseling, psychometric testing, and career mapping. These services provide recommendations based on standard assessment tools. They do not guarantee admission to specific institutions or employment offers.</li>
                                <li><strong>Financial Psychology:</strong> Coaching regarding behavioral spending, financial anxiety, and investment planning. This is educational and psychological in nature and does not constitute regulated financial or investment advice.</li>
                            </ul>

                            <h3>2. Medical & Emergency Disclaimer</h3>
                            <ul>
                                <li><strong>Non-Emergency Service:</strong> Decode Minds is not an emergency service. If you or the person you are consulting for is feeling suicidal, homicidal, or experiencing a medical emergency, please visit the nearest hospital or contact a crisis helpline immediately.</li>
                                <li><strong>No Medical Treatment:</strong> While Atul Agrawal is a Clinical Psychologist, the services provided online or in counseling settings do not include prescribing medication. If medication is required, a referral to a Psychiatrist will be provided.</li>
                            </ul>

                            <h3>3. Financial Guidance Disclaimer</h3>
                            <ul>
                                <li><strong>Educational Purpose:</strong> Any discussion regarding investments, asset allocation, or financial planning is strictly for educational and behavioral coaching purposes.</li>
                                <li><strong>No Guarantees:</strong> Decode Minds does not guarantee specific returns on investments. All financial markets carry risk. The Client retains full responsibility for their financial decisions and is encouraged to consult a certified tax planner or Chartered Accountant (CA) before executing major financial transactions.</li>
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
                            <p>If the Client is under the age of 18, the parent/guardian grants permission for their child to participate in counseling/career guidance sessions. Specifics of the conversation may be kept confidential to build trust, unless safety is a concern.</p>

                            <h3>8. Limitation of Liability</h3>
                            <p>The Client agrees that Decode Minds and Atul Agrawal shall not be liable for any direct, indirect, incidental, or consequential damages resulting from the use of these services. The Client bears sole responsibility for their life choices, career decisions, and financial actions taken following these sessions.</p>

                            <h3>9. Jurisdiction</h3>
                            <p>These terms are governed by the laws of India. Any disputes arising out of this agreement shall be subject to the exclusive jurisdiction of the courts in Nashik, Maharashtra.</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>{t("termsPage.disclaimerTitle")}</CardTitle>
                        </CardHeader>
                        <CardContent className="prose max-w-none dark:prose-invert">
                            <h3>1. Nature of Services</h3>
                            <p>The financial guidance provided by Decode Minds is designed to address the psychological and behavioral aspects of money management and to assist in general financial planning. While we provide investment roadmaps and planning strategies, the client retains full responsibility for their financial decisions.</p>

                            <h3>2. No Guarantee of Returns</h3>
                            <p>All investment strategies discussed involve inherent risks. Past performance is not indicative of future results. Decode Minds does not guarantee any specific financial outcome.</p>

                            <h3>3. Educational & Informational Purpose</h3>
                            <p>The information, tools, and assessments provided are for educational and planning purposes only. They do not constitute an offer to sell or a solicitation to buy any specific securities.</p>

                            <h3>4. Liability Waiver</h3>
                            <p>The client understands that markets are volatile. Decode Minds and Atul Agrawal shall not be held liable for any financial losses, damages, or missed opportunities. Clients are encouraged to conduct their own due diligence.</p>
                        </CardContent>
                    </Card>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default Terms;
