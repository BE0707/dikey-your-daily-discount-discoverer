import { motion } from "framer-motion";
import PinMark from "@/components/brand/PinMark";
import StoreBadges from "@/components/StoreBadges";
import { useLanguage } from "@/context/LanguageContext";

const ease = [0.22, 1, 0.36, 1] as const;

const CTASection = () => {
  const { t } = useLanguage();

  return (
    <section id="indir" className="bg-background px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="grain overflow-hidden rounded-[36px] bg-ink text-white">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-primary/30 blur-[120px]" />

        <div className="container-wide relative grid items-center gap-12 py-20 md:py-28 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease }}
          >
            <h2 className="max-w-2xl text-5xl sm:text-6xl lg:text-7xl">{t("cta.title")}</h2>
            <p className="mt-6 max-w-lg text-lg text-white/65">{t("cta.subtitle")}</p>
            <StoreBadges className="mt-10" size="h-14" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ type: "spring", stiffness: 120, damping: 14 }}
            className="relative mx-auto hidden aspect-square w-full max-w-sm items-center justify-center sm:flex"
            aria-hidden="true"
          >
            {[100, 76, 52].map((size) => (
              <span
                key={size}
                className="absolute rounded-full border border-white/10"
                style={{ width: `${size}%`, height: `${size}%` }}
              />
            ))}
            <PinMark
              className="relative w-1/2 drop-shadow-[0_24px_40px_hsl(var(--primary)/0.55)]"
              fill="hsl(var(--primary))"
              stroke="hsl(var(--primary))"
              glyph="#fff"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
