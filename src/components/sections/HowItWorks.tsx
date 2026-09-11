import { motion } from "framer-motion";
import { BadgePercent, MapPinned, ScanLine } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const ease = [0.22, 1, 0.36, 1] as const;

const HowItWorks = () => {
  const { t } = useLanguage();

  const steps = [
    { icon: MapPinned, title: t("how.s1.title"), description: t("how.s1.desc") },
    { icon: ScanLine, title: t("how.s2.title"), description: t("how.s2.desc") },
    { icon: BadgePercent, title: t("how.s3.title"), description: t("how.s3.desc") },
  ];

  return (
    <section id="nasil-kullanilir" className="bg-paper py-24 md:py-32">
      <div className="container-wide grid gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease }}
          className="lg:sticky lg:top-28 lg:self-start"
        >
          <p className="eyebrow text-primary">{t("how.eyebrow")}</p>
          <h2 className="mt-5 text-foreground">{t("how.title")}</h2>
          <p className="mt-6 max-w-md text-lg text-muted-foreground">{t("how.subtitle")}</p>
        </motion.div>

        <ol className="border-t-2 border-ink">
          {steps.map((step, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: index * 0.08, ease }}
              className="group grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 border-b border-ink/15 py-9 sm:grid-cols-[7rem_1fr_auto] sm:items-center sm:gap-x-8"
            >
              <span
                aria-hidden="true"
                className="text-6xl font-extrabold leading-none tracking-tighter text-transparent transition-colors duration-300 [-webkit-text-stroke:1.5px_hsl(var(--ink))] group-hover:text-primary group-hover:[-webkit-text-stroke:1.5px_hsl(var(--primary))] sm:text-7xl"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-2xl font-extrabold text-foreground sm:text-[1.7rem]">{step.title}</h3>
                <p className="mt-2 max-w-md text-muted-foreground">{step.description}</p>
              </div>
              <span className="col-start-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-background text-foreground shadow-soft transition-all duration-300 group-hover:-rotate-6 group-hover:bg-primary group-hover:text-primary-foreground sm:col-start-auto">
                <step.icon className="h-6 w-6" />
              </span>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default HowItWorks;
