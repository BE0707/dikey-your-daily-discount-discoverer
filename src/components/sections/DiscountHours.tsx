import { AnimatePresence, animate, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { isDealOpen, showcaseDeals } from "@/data/partners";
import { useLanguage } from "@/context/LanguageContext";
import { useIstanbulMinutes } from "@/hooks/use-istanbul-minutes";
import { formatClock, formatPercent } from "@/lib/format";
import { cn } from "@/lib/utils";

const DAY_START = 8 * 60;
const DAY_END = 24 * 60;
const STEP = 15;
const LAST_STOP = DAY_END - STEP;
const TICKS = [8, 10, 12, 14, 16, 18, 20, 22, 24];
const ease = [0.22, 1, 0.36, 1] as const;

const snap = (minutes: number) => Math.min(LAST_STOP, Math.max(DAY_START, Math.round(minutes / STEP) * STEP));
const toPercent = (minutes: number) => ((minutes - DAY_START) / (DAY_END - DAY_START)) * 100;

const DiscountHours = () => {
  const { t, language } = useLanguage();
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.3 });

  const liveMinutes = useIstanbulMinutes();
  const isNight = liveMinutes < DAY_START; // 00:00–07:59 is off the timeline
  const liveTarget = isNight ? 12 * 60 : snap(liveMinutes);

  // What the playhead shows: the visitor's choice, else the intro sweep, else live Antalya time.
  const [scrubbed, setScrubbed] = useState<number | null>(null);
  const [intro, setIntro] = useState<number | null>(reduceMotion ? null : DAY_START);
  const introRef = useRef<ReturnType<typeof animate> | null>(null);
  const selected = scrubbed ?? intro ?? liveTarget;
  const isLive = scrubbed === null && intro === null;

  useEffect(() => {
    if (!inView || intro === null) return;
    introRef.current = animate(DAY_START, liveTarget, {
      duration: 1.8,
      ease,
      onUpdate: (v) => setIntro(Math.round(v)),
      onComplete: () => setIntro(null),
    });
    return () => introRef.current?.stop();
    // The sweep runs once, when the section first comes into view.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  const scrubTo = (minutes: number) => {
    introRef.current?.stop();
    setIntro(null);
    setScrubbed(snap(minutes));
  };

  const openDeals = showcaseDeals.filter((deal) => isDealOpen(deal, selected));
  const playhead = toPercent(selected);

  const status = isLive ? (isNight ? t("hours.night") : t("hours.live")) : t("hours.selected");

  return (
    <section ref={sectionRef} id="firsat-saatleri" className="grain overflow-hidden bg-ink py-24 text-white md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/3 h-[520px] w-[520px] rounded-full bg-primary/25 blur-[140px]" />

      <div className="container-wide relative">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease }}
          >
            <p className="eyebrow text-primary-bright">{t("hours.eyebrow")}</p>
            <h2 className="mt-5 max-w-2xl">{t("hours.title")}</h2>
            <p className="mt-6 max-w-xl text-lg text-white/60">{t("hours.subtitle")}</p>
          </motion.div>

          <div className="flex flex-wrap items-end gap-x-5 gap-y-3 lg:flex-col lg:items-end lg:gap-3">
            <p className="text-7xl font-extrabold leading-none tracking-tighter tabular sm:text-8xl" aria-live="polite">
              {formatClock(selected)}
            </p>
            <div className="flex items-center gap-2 pb-2 lg:pb-0">
              <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white/[0.08] px-3 py-1.5 text-xs font-semibold text-white/80">
                <span className={cn("h-2 w-2 rounded-full", isLive ? "bg-primary-bright animate-pulse" : "bg-white/40")} />
                {status}
              </span>
              {!isLive && (
                <button
                  type="button"
                  onClick={() => {
                    introRef.current?.stop();
                    setIntro(null);
                    setScrubbed(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-ink transition-transform hover:-translate-y-0.5 focus-ring focus-visible:ring-offset-ink"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {t("hours.now")}
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[minmax(0,1fr)_21rem]">
          {/* Timeline */}
          <div className="rounded-[28px] bg-white/[0.04] p-4 ring-1 ring-white/10 sm:p-6">
            <div className="grid grid-cols-[6.75rem_minmax(0,1fr)] gap-x-3 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-x-5">
              <ul>
                {showcaseDeals.map((deal) => {
                  const open = isDealOpen(deal, selected);
                  return (
                    <li key={deal.partner.id} className="h-14">
                      <button
                        type="button"
                        onClick={() => scrubTo(deal.start + 30)}
                        className="flex h-full w-full items-center gap-2.5 rounded-lg text-left focus-ring focus-visible:ring-offset-ink"
                      >
                        <img
                          src={deal.partner.logo}
                          alt=""
                          className={cn(
                            "h-9 w-9 shrink-0 rounded-lg bg-white object-contain p-0.5 transition duration-300",
                            !open && "opacity-40 grayscale",
                          )}
                          loading="lazy"
                        />
                        <span
                          className={cn(
                            "min-w-0 truncate text-xs font-semibold transition-colors sm:text-sm",
                            open ? "text-white" : "text-white/45",
                          )}
                        >
                          {deal.partner.name}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div>
                <div className="relative">
                  {TICKS.map((hour) => (
                    <span
                      key={hour}
                      aria-hidden="true"
                      className="absolute inset-y-0 w-px bg-white/[0.07]"
                      style={{ left: `${toPercent(hour * 60)}%` }}
                    />
                  ))}

                  {showcaseDeals.map((deal) => {
                    const open = isDealOpen(deal, selected);
                    return (
                      <div key={deal.partner.id} className="relative h-14">
                        <div
                          className={cn(
                            "absolute top-1/2 flex h-8 -translate-y-1/2 items-center justify-end overflow-hidden rounded-md px-2 text-[11px] font-extrabold transition-all duration-300",
                            open
                              ? "bg-primary text-white shadow-[0_0_24px_-4px_hsl(var(--primary-bright)/0.7)]"
                              : "bg-white/[0.08] text-white/35",
                          )}
                          style={{
                            left: `${toPercent(deal.start)}%`,
                            width: `${toPercent(deal.end) - toPercent(deal.start)}%`,
                          }}
                        >
                          <span className="hidden sm:inline">{formatPercent(deal.rate, language)}</span>
                        </div>
                      </div>
                    );
                  })}

                  {/* Playhead */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-2 -top-3 z-10 w-0.5 -translate-x-1/2 bg-white"
                    style={{ left: `${playhead}%` }}
                  >
                    <span className="absolute -top-1.5 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-ink bg-white shadow-[0_0_0_4px_hsl(var(--primary-bright)/0.35)]" />
                  </div>

                  <input
                    type="range"
                    min={DAY_START}
                    max={LAST_STOP}
                    step={STEP}
                    value={selected}
                    onChange={(e) => scrubTo(Number(e.target.value))}
                    aria-label={t("hours.slider")}
                    aria-valuetext={formatClock(selected)}
                    className="peer absolute inset-0 z-20 h-full w-full cursor-ew-resize appearance-none bg-transparent opacity-0"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-2 rounded-xl ring-2 ring-primary-bright/0 transition peer-focus-visible:ring-primary-bright/80"
                  />
                </div>

                <div className="relative mt-4 h-4 text-[10px] font-semibold text-white/40 tabular sm:text-[11px]">
                  {TICKS.map((hour, index) => (
                    <span
                      key={hour}
                      className={cn(
                        "absolute",
                        index === 0 ? "" : index === TICKS.length - 1 ? "-translate-x-full" : "-translate-x-1/2",
                        index % 2 === 1 && "hidden sm:inline",
                      )}
                      style={{ left: `${toPercent(hour * 60)}%` }}
                    >
                      {String(hour).padStart(2, "0")}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Deals open at the selected time */}
          <div className="flex flex-col rounded-[28px] bg-white p-6 text-foreground shadow-lift">
            <p className="text-sm font-semibold text-muted-foreground">{t("hours.openAt")}</p>
            <p className="mt-1 text-2xl font-extrabold tracking-tight">
              {openDeals.length === 0
                ? t("hours.openNone")
                : openDeals.length === 1
                  ? t("hours.openCountOne")
                  : t("hours.openCount").replace("{count}", String(openDeals.length))}
            </p>

            <ul className="mt-5 flex-1 space-y-2">
              <AnimatePresence initial={false} mode="popLayout">
                {openDeals.map((deal) => (
                  <motion.li
                    key={deal.partner.id}
                    layout
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="flex items-center gap-3 rounded-2xl bg-paper p-2.5 pr-3"
                  >
                    <img src={deal.partner.logo} alt="" className="h-10 w-10 shrink-0 rounded-xl bg-white object-contain p-0.5" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold">{deal.partner.name}</p>
                      <p className="text-xs text-muted-foreground tabular">
                        {t("hours.ends").replace("{time}", formatClock(deal.end))}
                      </p>
                    </div>
                    <span className="text-lg font-extrabold tracking-tight text-primary">{formatPercent(deal.rate, language)}</span>
                  </motion.li>
                ))}
              </AnimatePresence>
              {openDeals.length === 0 && <li className="text-sm text-muted-foreground">{t("hours.openNoneHint")}</li>}
            </ul>
          </div>
        </div>

        <p className="mt-6 text-xs text-white/40">{t("hours.footnote")}</p>
      </div>
    </section>
  );
};

export default DiscountHours;
