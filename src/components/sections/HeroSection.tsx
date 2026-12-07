import { animate, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import PhoneMockup from "@/components/brand/PhoneMockup";
import StoreBadges from "@/components/StoreBadges";
import { partners } from "@/data/partners";
import { useLanguage } from "@/context/LanguageContext";
import { formatPercent } from "@/lib/format";

const ease = [0.22, 1, 0.36, 1] as const;

/** Highest rate advertised in diKey's own campaign visuals (%10 … %30). */
const MAX_RATE = 30;

/** Counts up once on mount; reduced-motion users get the final number straight away. */
const CountUp = ({ to }: { to: number }) => {
  const reduceMotion = useReducedMotion();
  const [value, setValue] = useState(reduceMotion ? to : 0);

  useEffect(() => {
    if (reduceMotion) {
      setValue(to);
      return;
    }
    const controls = animate(0, to, { duration: 1.4, delay: 0.5, ease, onUpdate: (v) => setValue(Math.round(v)) });
    return () => controls.stop();
  }, [to, reduceMotion]);

  return <span className="tabular">{value}</span>;
};

const HeroSection = () => {
  const { t, language } = useLanguage();

  // "Up to 30%": Turkish puts the qualifier after the number (%30'a varan), EN/DE before it.
  const qualifier = <span className="text-base font-bold tracking-normal sm:text-lg">{t("hero.stat1.qualifier")}</span>;
  const upTo = (
    <span className="whitespace-nowrap">
      {language !== "tr" && <>{qualifier} </>}
      {formatPercent(MAX_RATE, language)}
      {language === "tr" && qualifier}
    </span>
  );

  // Every number here must be backed by real data; the partner count comes from the published logos.
  const stats = [
    { value: upTo, label: t("hero.stat1.label") },
    { value: <><CountUp to={partners.length} />+</>, label: t("hero.stat2.label") },
    { value: t("hero.stat3.value"), label: t("hero.stat3.label") },
  ];

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease },
  });

  return (
    <section className="relative overflow-hidden pb-20 pt-28 sm:pt-32 lg:pb-28 lg:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 top-10 h-[680px] w-[680px] rounded-full bg-primary/[0.08] blur-3xl" />
        <div className="absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-paper blur-2xl" />
      </div>

      <div className="container-wide relative grid items-center gap-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-6">
        <div>
          <motion.span
            {...rise(0)}
            className="inline-flex items-center gap-2.5 rounded-full border border-border bg-background/80 py-1.5 pl-2.5 pr-3.5 text-xs font-semibold text-foreground shadow-soft backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-primary animate-ping-soft" />
              <span className="relative h-2 w-2 rounded-full bg-primary" />
            </span>
            {t("hero.eyebrow")}
          </motion.span>

          <motion.h1 {...rise(0.08)} className="mt-7 text-foreground">
            {/* The space keeps crawlers from reading the two lines as "okut,anında" */}
            <span className="block">{t("hero.title1")}</span>{" "}
            <span className="block text-primary">{t("hero.title2")}</span>
          </motion.h1>

          <motion.p {...rise(0.16)} className="mt-7 max-w-xl text-lg text-muted-foreground sm:text-xl">
            {t("hero.subtitle")}
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-5">
            <StoreBadges size="h-12" />
            <a
              href="#isletmeler"
              className="group inline-flex items-center gap-1.5 text-sm font-bold text-foreground underline-offset-4 hover:underline focus-ring rounded"
            >
              {t("hero.forBusiness")}
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </motion.div>

          <motion.dl {...rise(0.32)} className="mt-14 grid max-w-xl grid-cols-3 border-t border-border pt-6">
            {stats.map((stat, index) => (
              <div key={index} className="flex flex-col-reverse border-l border-border px-3 first:border-l-0 first:pl-0 sm:px-5">
                <dt className="mt-1.5 text-xs leading-snug text-muted-foreground sm:text-sm">{stat.label}</dt>
                <dd className="text-2xl font-extrabold tracking-tight text-foreground sm:text-[2rem] sm:leading-none">
                  {stat.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
          className="relative flex justify-center"
        >
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            {[380, 540, 700].map((size) => (
              <span
                key={size}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/10"
                style={{ width: size, height: size }}
              />
            ))}
          </div>
          <PhoneMockup />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
