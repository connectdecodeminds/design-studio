import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";

export function SEO() {
    const { t, i18n } = useTranslation();
    const lang = i18n.language;

    return (
        <Helmet>
            <title>{t("seo.title")}</title>
            <meta name="description" content={t("seo.description")} />
            <meta name="keywords" content={t("seo.keywords")} />
            <meta name="author" content="Decode Minds" />
            <meta name="robots" content="index, follow" />
            <meta name="language" content={lang === "hi" ? "Hindi" : "English"} />
            <meta name="geo.region" content="IN-MH" />
            <meta name="geo.placename" content={lang === "hi" ? "नाशिक, पुणे" : "Nashik, Pune"} />
            <meta name="distribution" content="India" />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content="website" />
            <meta property="og:title" content={t("seo.ogTitle")} />
            <meta property="og:description" content={t("seo.ogDescription")} />
            <meta property="og:site_name" content="Decode Minds" />
            <meta property="og:locale" content={lang === "hi" ? "hi_IN" : "en_IN"} />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={t("seo.twitterTitle")} />
            <meta name="twitter:description" content={t("seo.twitterDescription")} />
        </Helmet>
    );
}
