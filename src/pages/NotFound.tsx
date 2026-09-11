import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import PinMark from "@/components/brand/PinMark";
import { useLanguage } from "@/context/LanguageContext";

const NotFound = () => {
  const { t } = useLanguage();

  return (
    <main className="flex min-h-screen items-center justify-center bg-paper px-6">
      <Helmet>
        <title>{`404 · diKey`}</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="max-w-md text-center">
        <PinMark className="mx-auto h-24 w-24 -rotate-12" />
        <p className="mt-8 text-sm font-bold uppercase tracking-[0.16em] text-primary">404</p>
        <h1 className="mt-3 text-4xl sm:text-5xl">{t("notFound.title")}</h1>
        <p className="mt-5 text-lg text-muted-foreground">{t("notFound.desc")}</p>
        <Link
          to="/"
          className="mt-9 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 focus-ring"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("notFound.cta")}
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
