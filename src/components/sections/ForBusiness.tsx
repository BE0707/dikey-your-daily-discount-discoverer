import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight, CalendarClock, HandCoins, ScanLine, Users } from "lucide-react";
import PinMark from "@/components/brand/PinMark";
import { useLanguage } from "@/context/LanguageContext";
import { BUSINESS_LOGIN_URL, BUSINESS_REGISTER_URL } from "@/lib/links";
import { formatPercent } from "@/lib/format";
import { cn } from "@/lib/utils";

const RATES = [10, 15, 20, 25];
const WINDOWS = ["10:00–13:00", "14:00–17:00", "20:00–23:00"];
const ease = [0.22, 1, 0.36, 1] as const;

const Segmented = <T extends string | number>({
  options,
  value,
  onChange,
  render,
}: {
  options: T[];
  value: T;
  onChange: (value: T) => void;
  render: (value: T) => string;
}) => (
  <div className="flex flex-wrap gap-1.5">
    {options.map((option) => (
      <button
        key={option}
        type="button"
        onClick={() => onChange(option)}
        aria-pressed={option === value}
        className={cn(
          "rounded-xl px-3 py-2 text-sm font-bold tabular transition-all duration-200 focus-ring",
          option === value ? "bg-ink text-white shadow-soft" : "bg-paper text-foreground/70 hover:bg-muted hover:text-foreground",
        )}
      >
        {render(option)}
      </button>
    ))}
  </div>
);

const ForBusiness = () => {
  const { t, language } = useLanguage();
  const [rate, setRate] = useState(20);
  const [timeWindow, setTimeWindow] = useState(WINDOWS[1]);

  const points = [
    { icon: HandCoins, title: t("biz.p1.title"), description: t("biz.p1.desc") },
    { icon: CalendarClock, title: t("biz.p2.title"), description: t("biz.p2.desc") },
    { icon: ScanLine, title: t("biz.p3.title"), description: t("biz.p3.desc") },
    { icon: Users, title: t("biz.p4.title"), description: t("biz.p4.desc") },
  ];

  return (
    <section id="isletmeler" className="grain overflow-hidden bg-primary py-24 text-primary-foreground md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 -right-32 h-[560px] w-[560px] rounded-full bg-black/25 blur-[120px]" />

      <div className="container-wide relative grid gap-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease }}
        >
          <p className="eyebrow text-white/75">{t("biz.eyebrow")}</p>
          <h2 className="mt-5 max-w-xl">{t("biz.title")}</h2>
          <p className="mt-6 max-w-xl text-lg text-white/80">{t("biz.subtitle")}</p>

          <ul className="mt-12 grid gap-x-8 sm:grid-cols-2">
            {points.map((point) => (
              <li key={point.title} className="flex gap-4 border-t border-white/25 py-5">
                <point.icon className="mt-0.5 h-5 w-5 shrink-0" />
                <div>
                  <h3 className="text-base font-extrabold tracking-tight sm:text-lg">{point.title}</h3>
                  <p className="mt-1 text-sm text-white/75">{point.description}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href={BUSINESS_REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-extrabold text-primary shadow-[0_12px_30px_-12px_rgba(0,0,0,0.45)] transition-transform duration-200 hover:-translate-y-0.5 focus-ring focus-visible:ring-white focus-visible:ring-offset-primary"
            >
              {t("biz.register")}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={BUSINESS_LOGIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full px-6 py-3.5 text-sm font-bold text-white ring-1 ring-white/45 transition-colors duration-200 hover:bg-white/10 focus-ring focus-visible:ring-white focus-visible:ring-offset-primary"
            >
              {t("biz.login")}
            </a>
          </div>
        </motion.div>

        {/* Deal builder: what a venue sets up, and what users see */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: -2 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease }}
          className="rounded-[28px] bg-white p-6 text-foreground shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55)] sm:p-7"
        >
          <div className="flex items-center justify-between gap-4">
            <p className="text-lg font-extrabold tracking-tight">{t("biz.panel.title")}</p>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold text-primary">
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              {t("biz.panel.live")}
            </span>
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">{t("biz.panel.rate")}</p>
          <div className="mt-2.5">
            <Segmented<number> options={RATES} value={rate} onChange={setRate} render={(r) => formatPercent(r, language)} />
          </div>

          <p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">{t("biz.panel.window")}</p>
          <div className="mt-2.5">
            <Segmented<string> options={WINDOWS} value={timeWindow} onChange={setTimeWindow} render={(w) => w} />
          </div>

          <div className="my-6 border-t border-dashed border-border" />

          <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">{t("biz.panel.preview")}</p>
          <div className="mt-3 flex items-center gap-3 rounded-2xl bg-paper p-3">
            <PinMark className="h-12 w-12 shrink-0" fill="hsl(var(--primary))" glyph="#fff" ringless />
            <div className="min-w-0 flex-1">
              <p className="truncate font-extrabold">{t("biz.panel.venue")}</p>
              <p className="text-sm text-muted-foreground tabular">{timeWindow}</p>
            </div>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={rate}
                initial={{ opacity: 0, y: 12, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="text-3xl font-extrabold tracking-tight text-primary"
              >
                {formatPercent(rate, language)}
              </motion.span>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ForBusiness;
