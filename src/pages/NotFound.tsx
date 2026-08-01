
import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";

const NotFound = () => {
  const location = useLocation();
  const { t } = useTranslation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted">
      <Helmet>
        <title>Page Not Found (404) | Decode Minds</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="text-center">
        <h1 className="mb-4 text-3xl font-bold">404 — Page Not Found</h1>
        <p className="mb-4 text-lg text-muted-foreground">{t("notFound.message")}</p>
        <Link to="/" className="text-primary underline hover:text-primary/90">
          {t("common.returnHome")}
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
