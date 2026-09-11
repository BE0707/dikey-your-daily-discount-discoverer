import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";
import logoLight from "@/assets/logo-horizontal-light.png";
import StoreBadges from "@/components/StoreBadges";
import { useLanguage } from "@/context/LanguageContext";
import {
  BUSINESS_LOGIN_URL,
  BUSINESS_REGISTER_URL,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  PRIVACY_PATH,
  TERMS_PATH,
} from "@/lib/links";

const linkClass = "text-sm text-white/60 transition-colors duration-200 hover:text-white";

const Footer = () => {
  const { t } = useLanguage();

  const columns = [
    {
      title: t("footer.explore"),
      links: [
        { label: t("nav.howItWorks"), href: "/#nasil-kullanilir" },
        { label: t("nav.hours"), href: "/#firsat-saatleri" },
        { label: t("nav.faq"), href: "/#sss" },
      ],
    },
    {
      title: t("footer.business"),
      links: [
        { label: t("nav.businessRegister"), href: BUSINESS_REGISTER_URL, external: true },
        { label: t("nav.businessLogin"), href: BUSINESS_LOGIN_URL, external: true },
      ],
    },
    {
      title: t("footer.legal"),
      links: [
        { label: t("nav.privacy"), to: PRIVACY_PATH },
        { label: t("nav.terms"), to: TERMS_PATH },
      ],
    },
  ];

  return (
    <footer id="iletisim" className="bg-ink text-white">
      <div className="container-wide py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_repeat(3,minmax(0,0.6fr))_minmax(0,1fr)]">
          <div>
            <Link to="/" className="inline-block rounded focus-ring focus-visible:ring-offset-ink" aria-label="diKey">
              <img src={logoLight} alt="diKey" className="h-14 w-auto" width={683} height={365} loading="lazy" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">{t("footer.tagline")}</p>
            <StoreBadges className="mt-6" size="h-10" />
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/40">{column.title}</p>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {"to" in link && link.to ? (
                      <Link to={link.to} className={linkClass}>
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className={linkClass}
                        target={"external" in link && link.external ? "_blank" : undefined}
                        rel={"external" in link && link.external ? "noopener noreferrer" : undefined}
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/40">{t("footer.contact")}</p>
            <ul className="mt-5 space-y-3">
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className={`${linkClass} inline-flex items-center gap-2.5`}>
                  <Mail className="h-4 w-4 text-primary-bright" />
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a href={CONTACT_PHONE_HREF} className={`${linkClass} inline-flex items-center gap-2.5`}>
                  <Phone className="h-4 w-4 text-primary-bright" />
                  {CONTACT_PHONE_DISPLAY}
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-sm text-white/60">
                <MapPin className="h-4 w-4 text-primary-bright" />
                {t("footer.location")}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8 text-xs text-white/40">
          <p>{t("footer.copyright").replace("{year}", String(new Date().getFullYear()))}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
