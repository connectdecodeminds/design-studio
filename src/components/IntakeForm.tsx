
import React, { useState } from 'react';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { CalendarCheck } from "lucide-react";

const formSchema = z.object({
    fullName: z.string().min(2, { message: "Name must be at least 2 characters." }),
    age: z.string().min(1, { message: "Age is required." }),
    phone: z.string().min(10, { message: "A valid phone number is required." }),
    email: z.string().email({ message: "A valid email address is required." }),
    location: z.string().min(2, { message: "Location is required." }),
    occupation: z.string().min(2, { message: "Occupation is required." }),
    counselingFor: z.enum(["Myself", "My Child / Ward", "My Marriage / Relationship", "My Family"], {
        required_error: "Please select who this is for.",
    }),
    serviceArea: z.enum([
        "Child Development & Parenting",
        "Academic & Career Guidance",
        "Mental Health & Wellness",
        "Relationship & Marital Counseling",
    ], {
        required_error: "Please select a service area.",
    }),
    childAge: z.string().optional(),
    childConcern: z.array(z.string()).optional(),
    childBehavior: z.string().optional(),
    educationLevel: z.string().optional(),
    careerConfusion: z.array(z.string()).optional(),
    aptitudeTest: z.enum(["Yes", "No"]).optional(),
    mentalState: z.array(z.string()).optional(),
    mentalStateDuration: z.string().optional(),
    financialGoal: z.array(z.string()).optional(),
    investmentPortfolio: z.enum(["Yes", "No"]).optional(),
    relationshipStatus: z.string().optional(),
    relationshipGoal: z.string().optional(),
    commitmentScale: z.string().optional(),
    openToAssessments: z.enum(["Yes", "No", "Maybe"], {
        required_error: "Please select an option.",
    }),
    specificQuestions: z.string().optional(),
    acceptTerms: z.boolean().refine(val => val === true, {
        message: "You must accept the terms and conditions.",
    }),
}).superRefine((data, ctx) => {
    // Make section 4 fields mandatory
    if (!data.commitmentScale) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Please select your commitment level.", path: ["commitmentScale"] });
    }
    if (!data.specificQuestions || data.specificQuestions.trim() === "") {
        ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Please provide any specific questions or 'None'.", path: ["specificQuestions"] });
    }

    // Conditional mandatory fields based on service area
    if (data.serviceArea === "Child Development & Parenting") {
        if (!data.childAge) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Child age is required.", path: ["childAge"] });
        if (!data.childConcern || data.childConcern.length === 0) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Please select at least one concern.", path: ["childConcern"] });
        if (!data.childBehavior || data.childBehavior.trim() === "") ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Please describe the behavior.", path: ["childBehavior"] });
    }
    if (data.serviceArea === "Academic & Career Guidance") {
        if (!data.educationLevel) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Education level is required.", path: ["educationLevel"] });
        if (!data.careerConfusion || data.careerConfusion.length === 0) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Please select your confusions.", path: ["careerConfusion"] });
        if (!data.aptitudeTest) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Please select if you took a test previously.", path: ["aptitudeTest"] });
    }
    if (data.serviceArea === "Mental Health & Wellness") {
        if (!data.mentalState || data.mentalState.length === 0) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Please select your current state.", path: ["mentalState"] });
        if (!data.mentalStateDuration || data.mentalStateDuration.trim() === "") ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Please specify duration.", path: ["mentalStateDuration"] });
    }
    if (data.serviceArea === "Relationship & Marital Counseling") {
        if (!data.relationshipStatus) ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Relationship status is required.", path: ["relationshipStatus"] });
        if (!data.relationshipGoal || data.relationshipGoal.trim() === "") ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Goal is required.", path: ["relationshipGoal"] });
    }
});

export function IntakeForm() {
    const { t } = useTranslation();
    const [isSubmitted, setIsSubmitted] = useState(false);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            fullName: "",
            age: "",
            phone: "",
            email: "",
            location: "",
            occupation: "",
            childConcern: [],
            careerConfusion: [],
            mentalState: [],
            financialGoal: [],
            specificQuestions: "",
            commitmentScale: "",
        },
    });

    const serviceArea = form.watch("serviceArea");

    async function onSubmit(values: z.infer<typeof formSchema>) {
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
                const errorData = await response.json();
                throw new Error(errorData.message || 'Server error');
            }

            setIsSubmitted(true);
            setTimeout(() => {
                const el = document.getElementById('success-message');
                if (el) {
                    const y = el.getBoundingClientRect().top + window.scrollY - 100;
                    window.scrollTo({ top: y, behavior: 'smooth' });
                }
            }, 100);
        } catch (error: any) {
            toast.error(t("intakeForm.error"));
        }
    }

    if (isSubmitted) {
        return (
            <div id="success-message" className="w-full max-w-2xl mx-auto my-8">
                <div className="text-center space-y-8 animate-fade-in">
                    <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
                        <CalendarCheck className="w-12 h-12 text-green-600 animate-bounce" />
                    </div>
                    <h1 className="font-serif text-4xl font-bold text-accent">Thank You!</h1>
                    <p className="text-xl text-muted-foreground">
                        Your discovery call request has been received.
                    </p>

                    <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-border/50 mt-12 mx-4">
                        <div className="space-y-6">
                            <div className="p-6 bg-primary/5 rounded-xl border border-primary/10">
                                <CalendarCheck className="w-10 h-10 text-primary mx-auto mb-4" />
                                <h3 className="font-bold text-lg mb-2">We will connect with you soon!</h3>
                                <p className="text-sm text-muted-foreground">
                                    {t("intakeForm.success")} Keep an eye on your WhatsApp and Email for schedule confirmation.
                                </p>
                            </div>
                            <Link to="/" className="w-full block">
                                <Button className="btn-primary w-full rounded-full h-12 text-lg">
                                    {t("common.returnHome", "Return to Home")}
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <Card className="w-full max-w-4xl mx-auto my-8">
            <CardHeader>
                <CardTitle className="text-2xl font-bold text-center text-primary">{t("intakeForm.title")}</CardTitle>
                <CardDescription className="text-center">{t("intakeForm.desc")}</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold border-b pb-2">{t("intakeForm.s1Title")}</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <FormField
                                    control={form.control}
                                    name="fullName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>{t("intakeForm.fullName")}</FormLabel>
                                            <FormControl><Input placeholder="Kiran Sharma" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="age"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>{t("intakeForm.age")}</FormLabel>
                                            <FormControl><Input placeholder="30" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="phone"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>{t("intakeForm.phone")}</FormLabel>
                                            <FormControl><Input type="tel" placeholder="+91 9876543210" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>{t("intakeForm.email")}</FormLabel>
                                            <FormControl><Input type="email" placeholder="kiran@example.com" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="location"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>{t("intakeForm.location")}</FormLabel>
                                            <FormControl><Input placeholder="Nashik, Maharashtra" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="occupation"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>{t("intakeForm.occupation")}</FormLabel>
                                            <FormControl><Input placeholder="IT Professional / 10th Standard" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <FormField
                                control={form.control}
                                name="counselingFor"
                                render={({ field }) => (
                                    <FormItem className="space-y-3">
                                        <FormLabel>{t("intakeForm.whoFor")}</FormLabel>
                                        <FormControl>
                                            <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1">
                                                {["Myself", "My Child / Ward", "My Marriage / Relationship", "My Family"].map((item) => (
                                                    <FormItem key={item} className="flex items-center space-x-3 space-y-0">
                                                        <FormControl><RadioGroupItem value={item} /></FormControl>
                                                        <FormLabel className="font-normal">{item}</FormLabel>
                                                    </FormItem>
                                                ))}
                                            </RadioGroup>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold border-b pb-2">{t("intakeForm.s2Title")}</h3>
                            <FormField
                                control={form.control}
                                name="serviceArea"
                                render={({ field }) => (
                                    <FormItem className="space-y-3">
                                        <FormLabel>{t("intakeForm.primaryArea")}</FormLabel>
                                        <FormControl>
                                            <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col space-y-1">
                                                {[
                                                    "Child Development & Parenting",
                                                    "Academic & Career Guidance",
                                                    "Mental Health & Wellness",
                                                    "Relationship & Marital Counseling",
                                                ].map((item) => (
                                                    <FormItem key={item} className="flex items-center space-x-3 space-y-0">
                                                        <FormControl><RadioGroupItem value={item} /></FormControl>
                                                        <FormLabel className="font-normal">{item}</FormLabel>
                                                    </FormItem>
                                                ))}
                                            </RadioGroup>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        {serviceArea && (
                            <div className="space-y-4 animate-in fade-in zoom-in duration-300">
                                <h3 className="text-lg font-semibold border-b pb-2">{t("intakeForm.s3Title")}</h3>

                                {serviceArea === "Child Development & Parenting" && (
                                    <div className="space-y-4">
                                        <FormField
                                            control={form.control}
                                            name="childAge"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>{t("intakeForm.childAge")}</FormLabel>
                                                    <FormControl><Input {...field} /></FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="childConcern"
                                            render={() => (
                                                <FormItem>
                                                    <div className="mb-4"><FormLabel className="text-base">{t("intakeForm.primaryConcern")}</FormLabel></div>
                                                    {["Behavioral Issues (Tantrums, Aggression)", "Academic Focus / Refusal to Study", "Social Skills / Shyness", "Developmental Delays"].map((item) => (
                                                        <FormField
                                                            key={item}
                                                            control={form.control}
                                                            name="childConcern"
                                                            render={({ field }) => (
                                                                <FormItem key={item} className="flex flex-row items-start space-x-3 space-y-0">
                                                                    <FormControl>
                                                                        <Checkbox
                                                                            checked={field.value?.includes(item)}
                                                                            onCheckedChange={(checked) => checked ? field.onChange([...field.value || [], item]) : field.onChange(field.value?.filter((value) => value !== item))}
                                                                        />
                                                                    </FormControl>
                                                                    <FormLabel className="font-normal">{item}</FormLabel>
                                                                </FormItem>
                                                            )}
                                                        />
                                                    ))}
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="childBehavior"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>{t("intakeForm.describeBehavior")}</FormLabel>
                                                    <FormControl><Textarea {...field} /></FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                )}

                                {serviceArea === "Academic & Career Guidance" && (
                                    <div className="space-y-4">
                                        <FormField
                                            control={form.control}
                                            name="educationLevel"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>{t("intakeForm.educationLevel")}</FormLabel>
                                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                        <FormControl><SelectTrigger><SelectValue placeholder="Select level" /></SelectTrigger></FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="9th/10th">9th/10th</SelectItem>
                                                            <SelectItem value="11th/12th">11th/12th</SelectItem>
                                                            <SelectItem value="Undergraduate">Undergraduate</SelectItem>
                                                            <SelectItem value="Working Professional">Working Professional</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="careerConfusion"
                                            render={() => (
                                                <FormItem>
                                                    <div className="mb-4"><FormLabel className="text-base">{t("intakeForm.biggestConfusion")}</FormLabel></div>
                                                    {["Stream Selection (Science vs. Commerce vs. Arts)", "Choosing a specific career path / specialization", "Exam Anxiety / Stress", "Study Habits & Concentration", "Moving abroad vs. staying in India"].map((item) => (
                                                        <FormField
                                                            key={item}
                                                            control={form.control}
                                                            name="careerConfusion"
                                                            render={({ field }) => (
                                                                <FormItem key={item} className="flex flex-row items-start space-x-3 space-y-0">
                                                                    <FormControl>
                                                                        <Checkbox
                                                                            checked={field.value?.includes(item)}
                                                                            onCheckedChange={(checked) => checked ? field.onChange([...field.value || [], item]) : field.onChange(field.value?.filter((value) => value !== item))}
                                                                        />
                                                                    </FormControl>
                                                                    <FormLabel className="font-normal">{item}</FormLabel>
                                                                </FormItem>
                                                            )}
                                                        />
                                                    ))}
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="aptitudeTest"
                                            render={({ field }) => (
                                                <FormItem className="space-y-3">
                                                    <FormLabel>{t("intakeForm.aptitudePreviously")}</FormLabel>
                                                    <FormControl>
                                                        <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-row space-x-4">
                                                            <FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="Yes" /></FormControl><FormLabel className="font-normal">Yes</FormLabel></FormItem>
                                                            <FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="No" /></FormControl><FormLabel className="font-normal">No</FormLabel></FormItem>
                                                        </RadioGroup>
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                )}

                                {serviceArea === "Mental Health & Wellness" && (
                                    <div className="space-y-4">
                                        <FormField
                                            control={form.control}
                                            name="mentalState"
                                            render={() => (
                                                <FormItem>
                                                    <div className="mb-4"><FormLabel className="text-base">{t("intakeForm.currentState")}</FormLabel></div>
                                                    {["Constant worry or anxiety", "Low mood / Lack of energy", "Workplace stress / Burnout", "Sleep disturbances", "Anger management issues"].map((item) => (
                                                        <FormField
                                                            key={item}
                                                            control={form.control}
                                                            name="mentalState"
                                                            render={({ field }) => (
                                                                <FormItem key={item} className="flex flex-row items-start space-x-3 space-y-0">
                                                                    <FormControl>
                                                                        <Checkbox
                                                                            checked={field.value?.includes(item)}
                                                                            onCheckedChange={(checked) => checked ? field.onChange([...field.value || [], item]) : field.onChange(field.value?.filter((value) => value !== item))}
                                                                        />
                                                                    </FormControl>
                                                                    <FormLabel className="font-normal">{item}</FormLabel>
                                                                </FormItem>
                                                            )}
                                                        />
                                                    ))}
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="mentalStateDuration"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>{t("intakeForm.howLongState")}</FormLabel>
                                                    <FormControl><Input placeholder="e.g., 2 months" {...field} /></FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                )}

                                {serviceArea === "Relationship & Marital Counseling" && (
                                    <div className="space-y-4">
                                        <FormField
                                            control={form.control}
                                            name="relationshipStatus"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>{t("intakeForm.status")}</FormLabel>
                                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                        <FormControl><SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger></FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="Single">Single</SelectItem>
                                                            <SelectItem value="Dating">Dating</SelectItem>
                                                            <SelectItem value="Engaged">Engaged</SelectItem>
                                                            <SelectItem value="Married">Married</SelectItem>
                                                            <SelectItem value="Separated">Separated</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="relationshipGoal"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>{t("intakeForm.relationshipGoal")}</FormLabel>
                                                    <FormControl><Input placeholder="e.g., Better communication" {...field} /></FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                )}

                            </div>
                        )}

                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold border-b pb-2">{t("intakeForm.s4Title")}</h3>
                            <FormField
                                control={form.control}
                                name="commitmentScale"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>{t("intakeForm.commitmentScale")}</FormLabel>
                                        <FormControl>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl><SelectTrigger><SelectValue placeholder="Select scale" /></SelectTrigger></FormControl>
                                                <SelectContent>
                                                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                                                        <SelectItem key={num} value={num.toString()}>{num}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="openToAssessments"
                                render={({ field }) => (
                                    <FormItem className="space-y-3">
                                        <FormLabel>{t("intakeForm.openToAssessments")}</FormLabel>
                                        <FormControl>
                                            <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-row space-x-4">
                                                {["Yes", "No", "Maybe"].map(opt => (
                                                    <FormItem key={opt} className="flex items-center space-x-2"><FormControl><RadioGroupItem value={opt} /></FormControl><FormLabel className="font-normal">{opt}</FormLabel></FormItem>
                                                ))}
                                            </RadioGroup>
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="specificQuestions"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>{t("intakeForm.specificQuestions")}</FormLabel>
                                        <FormControl><Textarea {...field} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <FormField
                            control={form.control}
                            name="acceptTerms"
                            render={({ field }) => (
                                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4 shadow">
                                    <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                                    <div className="space-y-1 leading-none">
                                        <FormLabel className="flex flex-wrap items-center gap-1 font-normal">
                                            {t("intakeForm.acceptTerms")}
                                            <Link to="/terms" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">
                                                {t("intakeForm.termsLink")}
                                            </Link>
                                            {t("intakeForm.acceptTermsAnd")}
                                            <Link to="/privacy" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">
                                                {t("intakeForm.privacyLink")}
                                            </Link>
                                            {t("intakeForm.acceptTermsSuffix", "")}
                                        </FormLabel>
                                        <FormDescription>{t("intakeForm.acceptTermsDesc")}</FormDescription>
                                    </div>
                                </FormItem>
                            )}
                        />

                        <Button type="submit" className="w-full">{t("intakeForm.submit")}</Button>
                    </form>
                </Form>
            </CardContent>
        </Card >
    );
}
