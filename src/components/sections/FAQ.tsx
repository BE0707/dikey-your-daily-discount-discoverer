import { motion } from "framer-motion";
import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Trash2, Wallet } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useLanguage } from "@/context/LanguageContext";
import { CONTACT_EMAIL, PRIVACY_PATH, TERMS_PATH } from "@/lib/links";
import { FAQ_KEYS } from "@/data/faq";

const ease = [0.22, 1, 0.36, 1] as const;

/** Replaces {privacyLink} / {termsLink} tokens in an answer with router links. */
const withLinks = (text: string, links: Record<string, ReactNode>) =>
  text.split(/(\{\w+\})/g).map((part, index) => {
    const token = part.match(/^\{(\w+)\}$/)?.[1];
    return <Fragment key={index}>{token && links[token] ? links[token] : part}</Fragment>;
  });

const FAQ = () => {
  const { t } = useLanguage();

  const linkClass = "font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary";
  const links = {
    privacyLink: (
      <Link to={PRIVACY_PATH} className={linkClass}>
        {t("faq.privacyLinkText")}
      </Link>
    ),
    termsLink: (
      <Link to={TERMS_PATH} className={linkClass}>
        {t("faq.termsLinkText")}
      </Link>
    ),
  };

  const trust = [
    { icon: ShieldCheck, title: t("trust.p1.title"), description: t("trust.p1.desc") },
    { icon: Wallet, title: t("trust.p2.title"), description: t("trust.p2.desc") },
    { icon: Trash2, title: t("trust.p3.title"), description: t("trust.p3.desc") },
  ];

  return (
    <section id="sss" className="bg-background py-24 md:py-32">
      <div className="container-wide grid gap-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease }}
        >
          <p className="eyebrow text-primary">{t("faq.eyebrow")}</p>
          <h2 className="mt-5 text-foreground">{t("faq.title")}</h2>
          <p className="mt-6 max-w-md text-lg text-muted-foreground">
            {t("faq.subtitle")}{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
              {CONTACT_EMAIL}
            </a>
          </p>

          <div id="gizlilik" className="mt-12 rounded-[24px] bg-paper p-6 sm:p-7">
            <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-foreground">{t("trust.title")}</p>
            <ul className="mt-5 space-y-5">
              {trust.map((item) => (
                <li key={item.title} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-background text-primary shadow-soft">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-bold text-foreground">{item.title}</p>
                    <p className="mt-0.5 text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-5 text-sm">
              <Link to={PRIVACY_PATH} className={linkClass}>
                {t("nav.privacy")}
              </Link>
              <Link to={TERMS_PATH} className={linkClass}>
                {t("nav.terms")}
              </Link>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
        >
          <Accordion type="single" collapsible defaultValue="faq-1" className="border-t-2 border-ink">
            {FAQ_KEYS.map((key) => (
              <AccordionItem key={key} value={`faq-${key}`} className="border-b border-ink/15">
                <AccordionTrigger className="gap-6 py-6 text-left text-lg font-extrabold tracking-tight text-foreground hover:text-primary hover:no-underline sm:text-xl [&>svg]:h-5 [&>svg]:w-5 [&>svg]:text-primary">
                  {t(`faq.q${key}`)}
                </AccordionTrigger>
                <AccordionContent className="pb-6 pr-10 text-base leading-relaxed text-muted-foreground">
                  {withLinks(t(`faq.a${key}`), links)}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
