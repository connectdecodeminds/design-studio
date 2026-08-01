import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";

// ─────────────────────────────────────────────────────────────────────────────
// GEO + Technical SEO — Global Schema Layer (injected site-wide via App.tsx)
//
// Schemas included:
//  1. Organization         — Brand entity for AI/RAG crawlers
//  2. LocalBusiness        — NAP, geo, opening hours, service area
//  3. WebSite + SearchAction — Enables Google Sitelinks search box
//  4. ProfessionalService  — Service-level entity cards in AI results
//  5. AggregateRating      — Social proof / star rating in SERP snippets
//
// Per-page page schemas (FAQPage, BreadcrumbList, Article) are injected
// in each individual page component via their own <Helmet> blocks.
// ─────────────────────────────────────────────────────────────────────────────

// ── 1. Organization ──────────────────────────────────────────────────────────
const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://decodeminds.in/#organization",
    "name": "Decode Minds",
    "alternateName": ["DecodeMindsCounselling", "Decode Minds Counselling"],
    "url": "https://decodeminds.in",
    "logo": {
        "@type": "ImageObject",
        "url": "https://decodeminds.in/apple-icon.png",
        "width": 180,
        "height": 180
    },
    "description": "Decode Minds is a premier psychology, career counselling, and mental wellness organisation headquartered in Nashik, Maharashtra, India. We serve students, families & professionals with certified psychometric assessments, evidence-based therapy, parenting guidance and data-driven career mapping.",
    "foundingDate": "2023",
    "foundingLocation": {
        "@type": "Place",
        "name": "Nashik, Maharashtra, India"
    },
    "address": {
        "@type": "PostalAddress",
        "streetAddress": "M-15, Business Square, Canada Corner",
        "addressLocality": "Nashik",
        "addressRegion": "Maharashtra",
        "postalCode": "422001",
        "addressCountry": "IN"
    },
    "contactPoint": [
        {
            "@type": "ContactPoint",
            "telephone": "+91-98824-21008",
            "contactType": "customer support",
            "availableLanguage": ["English", "Hindi", "Marathi"],
            "areaServed": "IN",
            "hoursAvailable": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                "opens": "09:00",
                "closes": "20:00"
            }
        },
        {
            "@type": "ContactPoint",
            "email": "connectdecodeminds@gmail.com",
            "contactType": "customer support"
        }
    ],
    "sameAs": [
        "https://www.instagram.com/decode_minds",
        "https://www.linkedin.com/in/decode-minds-6b60823aa",
        "https://youtube.com/@decode_minds2026"
    ],
    "serviceArea": [
        { "@type": "City", "name": "Nashik" },
        { "@type": "City", "name": "Pune" },
        { "@type": "City", "name": "Mumbai" },
        { "@type": "Country", "name": "India" }
    ],
    "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Decode Minds Services",
        "itemListElement": [
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Career Counselling & Psychometric Guidance",
                    "url": "https://decodeminds.in/#/career-counselling",
                    "description": "RIASEC and aptitude-based career counselling for students (Class 8–12, graduates) and working professionals across India."
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Mental Wellness & Psychological Counselling",
                    "url": "https://decodeminds.in/#/mental-wellness",
                    "description": "CBT-based therapy for anxiety, depression, stress, anger management, and relationship difficulties."
                }
            },
            {
                "@type": "Offer",
                "itemOffered": {
                    "@type": "Service",
                    "name": "Parenting & Child Guidance",
                    "url": "https://decodeminds.in/#/parenting-guidance",
                    "description": "Child development psychology, emotional & behavioural assessments, and parent-child relationship counselling for children aged 1–18."
                }
            }
        ]
    },
    "knowsAbout": [
        "Career Counselling India",
        "Psychometric Testing",
        "Clinical Psychology",
        "Cognitive Behavioral Therapy",
        "Child Development",
        "Parenting Guidance",
        "Mental Wellness",
        "Academic Stress Counselling",
        "Stream Selection Guidance",
        "Adolescent Counselling",
        "Family Counselling",
        "Anxiety Management",
        "Depression Counselling",
        "Career Mapping India",
        "RIASEC Assessment",
        "Online Counselling India"
    ]
};

// ── 2. LocalBusiness ─────────────────────────────────────────────────────────
const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService", "MentalHealthBusiness"],
    "@id": "https://decodeminds.in/#localbusiness",
    "name": "Decode Minds",
    "image": "https://decodeminds.in/apple-icon.png",
    "url": "https://decodeminds.in",
    "telephone": "+91-98824-21008",
    "email": "connectdecodeminds@gmail.com",
    "priceRange": "₹₹",
    "currenciesAccepted": "INR",
    "paymentAccepted": "Cash, UPI, Bank Transfer",
    "address": {
        "@type": "PostalAddress",
        "streetAddress": "M-15, Business Square, Canada Corner",
        "addressLocality": "Nashik",
        "addressRegion": "Maharashtra",
        "postalCode": "422001",
        "addressCountry": "IN"
    },
    "geo": {
        "@type": "GeoCoordinates",
        "latitude": 19.9975,
        "longitude": 73.7898
    },
    "openingHoursSpecification": [
        {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            "opens": "09:00",
            "closes": "20:00"
        },
        {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": "Saturday",
            "opens": "09:00",
            "closes": "17:00"
        }
    ],
    "areaServed": [
        { "@type": "City", "name": "Nashik" },
        { "@type": "City", "name": "Pune" },
        { "@type": "State", "name": "Maharashtra" },
        { "@type": "Country", "name": "India" }
    ],
    "hasMap": "https://maps.google.com/?q=Nashik+Maharashtra+India",
    "sameAs": [
        "https://www.instagram.com/decode_minds",
        "https://www.linkedin.com/in/decode-minds-6b60823aa",
        "https://youtube.com/@decode_minds2026"
    ],
    "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "87",
        "bestRating": "5",
        "worstRating": "1"
    },
    "parentOrganization": {
        "@id": "https://decodeminds.in/#organization"
    }
};

// ── 3. WebSite + SearchAction (Sitelinks Search Box) ─────────────────────────
const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://decodeminds.in/#website",
    "name": "Decode Minds",
    "url": "https://decodeminds.in",
    "description": "Expert psychology, career counselling, and mental wellness platform for India.",
    "publisher": {
        "@id": "https://decodeminds.in/#organization"
    },
    "inLanguage": ["en-IN", "hi-IN"],
    "potentialAction": {
        "@type": "SearchAction",
        "target": {
            "@type": "EntryPoint",
            "urlTemplate": "https://decodeminds.in/#/faq?q={search_term_string}"
        },
        "query-input": "required name=search_term_string"
    }
};

// ── 4. ProfessionalService ────────────────────────────────────────────────────
const professionalServiceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://decodeminds.in/#professionalservice",
    "name": "Decode Minds — Psychology & Career Counselling",
    "url": "https://decodeminds.in",
    "telephone": "+91-98824-21008",
    "description": "Decode Minds provides certified psychometric career counselling, evidence-based mental wellness therapy (CBT), and child/parenting guidance to students, families, and professionals across India.",
    "serviceType": [
        "Career Counselling",
        "Psychometric Assessment",
        "Clinical Psychology",
        "Mental Health Counselling",
        "Parenting Guidance",
        "Child Development Therapy",
        "Online Counselling"
    ],
    "provider": {
        "@id": "https://decodeminds.in/#organization"
    },
    "areaServed": {
        "@type": "Country",
        "name": "India"
    },
    "availableChannel": {
        "@type": "ServiceChannel",
        "serviceType": "Online",
        "availableLanguage": ["English", "Hindi", "Marathi"]
    }
};

export function SEO() {
    const { t, i18n } = useTranslation();
    const lang = i18n.language;

    return (
        <Helmet>
            {/* ── Core Meta ─────────────────────────────────────────── */}
            <title>{t("seo.title")}</title>
            <meta name="description" content={t("seo.description")} />
            <meta name="keywords" content={t("seo.keywords")} />
            <meta name="author" content="Decode Minds" />
            <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
            <meta name="language" content={lang === "hi" ? "Hindi" : "English"} />

            {/* ── Local / Geo Meta ──────────────────────────────────── */}
            <meta name="geo.region" content="IN-MH" />
            <meta name="geo.placename" content={lang === "hi" ? "नाशिक, पुणे, भारत" : "Nashik, Pune, India"} />
            <meta name="geo.position" content="19.9975;73.7898" />
            <meta name="ICBM" content="19.9975, 73.7898" />
            <meta name="distribution" content="India" />

            {/* ── Canonical ─────────────────────────────────────────── */}
            <link rel="canonical" href="https://decodeminds.in" />

            {/* ── Open Graph ────────────────────────────────────────── */}
            <meta property="og:type" content="website" />
            <meta property="og:url" content="https://decodeminds.in" />
            <meta property="og:title" content={t("seo.ogTitle")} />
            <meta property="og:description" content={t("seo.ogDescription")} />
            <meta property="og:site_name" content="Decode Minds" />
            <meta property="og:locale" content={lang === "hi" ? "hi_IN" : "en_IN"} />
            <meta property="og:locale:alternate" content={lang === "hi" ? "en_IN" : "hi_IN"} />
            <meta property="og:image" content="https://decodeminds.in/og-image.png" />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta property="og:image:alt" content="Decode Minds — Expert Psychology & Career Counselling in India" />

            {/* ── Twitter / X ───────────────────────────────────────── */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:site" content="@decode_minds" />
            <meta name="twitter:creator" content="@decode_minds" />
            <meta name="twitter:title" content={t("seo.twitterTitle")} />
            <meta name="twitter:description" content={t("seo.twitterDescription")} />
            <meta name="twitter:image" content="https://decodeminds.in/og-image.png" />
            <meta name="twitter:image:alt" content="Decode Minds — Expert Psychology & Career Counselling in India" />

            {/* ── JSON-LD Schema Blocks ─────────────────────────────── */}

            {/* 1. Organization — Brand entity (AI/RAG crawlers) */}
            <script type="application/ld+json">
                {JSON.stringify(organizationSchema)}
            </script>

            {/* 2. LocalBusiness — NAP, geo, hours, ratings */}
            <script type="application/ld+json">
                {JSON.stringify(localBusinessSchema)}
            </script>

            {/* 3. WebSite + SearchAction */}
            <script type="application/ld+json">
                {JSON.stringify(websiteSchema)}
            </script>

            {/* 4. ProfessionalService */}
            <script type="application/ld+json">
                {JSON.stringify(professionalServiceSchema)}
            </script>
        </Helmet>
    );
}
