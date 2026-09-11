import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, BatteryFull, Check, ChevronDown, Clock, MapPin, QrCode, Signal, Wifi } from "lucide-react";
import { showcaseDeals, type CategoryKey, type Deal } from "@/data/partners";
import { useLanguage } from "@/context/LanguageContext";
import { formatClock, formatPercent } from "@/lib/format";
import { cn } from "@/lib/utils";
import PinMark from "@/components/brand/PinMark";
import FakeQr from "@/components/brand/FakeQr";

/** Pin tips on the 280×600 screen. West = Konyaaltı, east = Lara. */
const PIN_POSITIONS: Record<string, { x: number; y: number }> = {
  understone: { x: 44, y: 318 },
  antalyapet: { x: 96, y: 340 },
  bemily: { x: 118, y: 214 },
  pusula: { x: 170, y: 168 },
  therabliss: { x: 190, y: 268 },
  mila: { x: 236, y: 212 },
};

const CYCLE_MS = 3200;
const SCAN_MS = 1700;
const spring = { type: "spring", stiffness: 380, damping: 30 } as const;

const MapBackdrop = ({ seaLabel }: { seaLabel: string }) => (
  <svg viewBox="0 0 280 600" className="absolute inset-0 h-full w-full" aria-hidden="true">
    <rect width="280" height="600" fill="#F3EFE8" />
    <path d="M86 226c16-14 44-12 52 4 7 15-4 30-22 32-22 2-44-18-30-36Z" fill="#E3E9D8" />
    <path d="M196 300c14-8 36-2 38 14 2 13-12 22-28 20-15-2-24-26-10-34Z" fill="#E3E9D8" />
    <g fill="none" stroke="#fff" strokeLinecap="round">
      <path d="M0 150c80 8 200-10 280 0M0 238c70-6 150 8 280-6M20 120c10 60 30 120 16 200M120 120c-6 70 10 150 4 220M200 120c10 60-6 120 14 190M250 130c-10 50 6 110-2 160" strokeWidth="2" opacity=".9" />
      <path d="M58 120c2 80 8 180 2 266M150 120c-4 90 10 180 6 272M232 120c-6 80 6 170 10 225M0 190c90-10 180 10 280-6M0 280c100 10 190-10 280 2" strokeWidth="5" />
    </g>
    <path d="M-10 372c80 28 140 26 190 8s70-38 110-48" fill="none" stroke="#E4DDD2" strokeWidth="9" strokeLinecap="round" />
    <path d="M-10 372c80 28 140 26 190 8s70-38 110-48" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
    <path d="M0 392c70 28 130 26 180 8s70-40 100-50V600H0Z" fill="#D5E5EC" />
    <path d="M0 392c70 28 130 26 180 8s70-40 100-50" fill="none" stroke="#C2D7E0" strokeWidth="1.5" />
    <g fontFamily="inherit" fontWeight="700" fontSize="7.5" letterSpacing="1.6" fill="#A0978B">
      <text x="14" y="352">KONYAALTI</text>
      <text x="112" y="252">MURATPAŞA</text>
      <text x="238" y="304">LARA</text>
    </g>
    <text x="108" y="432" fontFamily="inherit" fontStyle="italic" fontWeight="600" fontSize="8" letterSpacing="3" fill="#93B3C1">
      {seaLabel}
    </text>
  </svg>
);

const PhoneMockup = () => {
  const { t, language } = useLanguage();
  const reduceMotion = useReducedMotion();

  const categories = useMemo(
    () => ["all", ...Array.from(new Set(showcaseDeals.map((d) => d.partner.category)))] as (CategoryKey | "all")[],
    [],
  );

  const [category, setCategory] = useState<CategoryKey | "all">("all");
  const [selectedId, setSelectedId] = useState("therabliss");
  const [autoplay, setAutoplay] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [scanned, setScanned] = useState(false);

  const visibleDeals = useMemo(
    () => (category === "all" ? showcaseDeals : showcaseDeals.filter((d) => d.partner.category === category)),
    [category],
  );
  const selected: Deal = showcaseDeals.find((d) => d.partner.id === selectedId) ?? showcaseDeals[0];

  // Walk through the pins until the visitor takes over.
  useEffect(() => {
    if (!autoplay || reduceMotion || qrOpen || hovered) return;
    const timer = window.setInterval(() => {
      setSelectedId((current) => {
        const index = visibleDeals.findIndex((d) => d.partner.id === current);
        return visibleDeals[(index + 1) % visibleDeals.length].partner.id;
      });
    }, CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [autoplay, reduceMotion, qrOpen, hovered, visibleDeals]);

  useEffect(() => {
    if (!qrOpen) {
      setScanned(false);
      return;
    }
    const timer = window.setTimeout(() => setScanned(true), reduceMotion ? 0 : SCAN_MS);
    return () => window.clearTimeout(timer);
  }, [qrOpen, reduceMotion]);

  const pickCategory = (key: CategoryKey | "all") => {
    setAutoplay(false);
    setCategory(key);
    const first = key === "all" ? showcaseDeals[0] : showcaseDeals.find((d) => d.partner.category === key);
    if (first) setSelectedId(first.partner.id);
  };

  const pickDeal = (id: string) => {
    setAutoplay(false);
    setSelectedId(id);
  };

  const rate = formatPercent(selected.rate, language);
  const timeWindow = `${formatClock(selected.start)}–${formatClock(selected.end)}`;

  return (
    <div className="relative mx-auto w-[304px]" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      {/* Brand speech bubble, as in the diKey campaign visuals */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: 0.6, rotate: -18 }}
        animate={{ opacity: 1, scale: 1, rotate: -7 }}
        transition={{ ...spring, delay: 0.9 }}
        className="absolute -top-10 right-2 z-30 sm:-right-28 sm:top-10 lg:-right-24 xl:-right-36"
        aria-hidden="true"
      >
        <div className="relative rounded-[22px] bg-primary px-4 py-3 text-primary-foreground shadow-red">
          <p className="max-w-[8.5rem] text-[15px] font-extrabold leading-[1.1] tracking-tight">{t("phone.bubble")}</p>
          <span className="absolute -bottom-2 left-6 h-5 w-5 rotate-45 rounded-[4px] bg-primary" />
        </div>
      </motion.div>

      {/* Toast that confirms the checkout scan */}
      <AnimatePresence>
        {scanned && (
          <motion.div
            initial={{ opacity: 0, x: -24, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -16, scale: 0.95 }}
            transition={spring}
            className="absolute -left-4 bottom-28 z-30 flex items-center gap-3 rounded-2xl border border-border/70 bg-background/95 py-2.5 pl-2.5 pr-4 shadow-lift backdrop-blur sm:-left-24 lg:-left-16 xl:-left-28"
            role="status"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Check className="h-5 w-5" strokeWidth={3} />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-bold text-foreground">{t("phone.applied")}</span>
              <span className="block text-xs text-muted-foreground">
                {selected.partner.name} · <span className="font-semibold text-primary">{rate}</span>
              </span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Device */}
      <div
        className="relative rounded-[52px] bg-ink p-3 shadow-phone ring-1 ring-black/10"
        role="group"
        aria-label={t("phone.label")}
      >
        <div className="absolute -left-[3px] top-28 h-12 w-[3px] rounded-l bg-ink-soft" />
        <div className="absolute -right-[3px] top-36 h-20 w-[3px] rounded-r bg-ink-soft" />

        <div className="relative h-[600px] w-[280px] overflow-hidden rounded-[40px] bg-[#F3EFE8] text-foreground">
          <MapBackdrop seaLabel={t("phone.sea")} />

          {/* Status bar + app header */}
          <div className="absolute inset-x-0 top-0 z-10 bg-gradient-to-b from-white via-white/95 to-white/0 pb-6">
            <div className="flex h-11 items-center justify-between px-7 pt-1 text-[13px] font-semibold">
              <span className="tabular">9:41</span>
              <span className="absolute left-1/2 top-2.5 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-ink" />
              <span className="flex items-center gap-1">
                <Signal className="h-3.5 w-3.5" strokeWidth={2.5} />
                <Wifi className="h-3.5 w-3.5" strokeWidth={2.5} />
                <BatteryFull className="h-4 w-4" strokeWidth={2} />
              </span>
            </div>
            <div className="flex items-center justify-between px-4 pt-1">
              <div className="flex items-center gap-1">
                <PinMark className="h-7 w-7" ringless />
                <span className="text-[17px] font-extrabold tracking-tight">diKey</span>
              </div>
              <span className="flex items-center gap-1 rounded-full bg-paper px-2.5 py-1.5 text-[11px] font-semibold shadow-soft">
                <MapPin className="h-3.5 w-3.5 text-primary" />
                {t("phone.location")}
                <ChevronDown className="h-3 w-3 text-muted-foreground" />
              </span>
            </div>
            <div className="no-scrollbar mt-3 flex gap-1.5 overflow-x-auto px-4">
              {categories.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => pickCategory(key)}
                  aria-pressed={category === key}
                  className={cn(
                    "shrink-0 rounded-full px-3 py-1.5 text-[11px] font-bold transition-colors duration-200 focus-ring",
                    category === key
                      ? "bg-ink text-white"
                      : "bg-white text-foreground/70 shadow-soft ring-1 ring-border hover:text-foreground",
                  )}
                >
                  {key === "all" ? t("phone.all") : t(`category.${key}`)}
                </button>
              ))}
            </div>
          </div>

          {/* Deal pins */}
          {showcaseDeals.map((deal) => {
            const pos = PIN_POSITIONS[deal.partner.id];
            const isVisible = visibleDeals.includes(deal);
            const isSelected = deal.partner.id === selected.partner.id;
            return (
              <motion.button
                key={deal.partner.id}
                type="button"
                onClick={() => pickDeal(deal.partner.id)}
                disabled={!isVisible}
                aria-label={`${deal.partner.name}, ${formatPercent(deal.rate, language)}`}
                aria-pressed={isSelected}
                className="absolute z-[5] rounded-full focus-ring disabled:pointer-events-none"
                // framer-motion owns `transform` here, so the tip offset goes through x/y, not Tailwind classes
                style={{ left: pos.x, top: pos.y, x: "-50%", y: "-100%", originX: 0.5, originY: 1 }}
                animate={{ scale: isSelected ? 1.35 : 1, opacity: isVisible ? 1 : 0.25 }}
                whileHover={{ scale: isSelected ? 1.4 : 1.12 }}
                transition={spring}
              >
                {isSelected && !reduceMotion && (
                  <span className="absolute -bottom-1.5 left-[calc(50%-6px)] h-3 w-3 rounded-full bg-primary/60 animate-ping-soft" />
                )}
                <PinMark
                  className="relative h-8 w-8 drop-shadow-[0_4px_6px_rgba(120,20,10,0.35)]"
                  fill={isSelected ? "hsl(var(--primary))" : "#fff"}
                  glyph={isSelected ? "#fff" : "#111"}
                  ringless
                />
              </motion.button>
            );
          })}

          {/* Venue sheet. popLayout renders the new card at once (the old one fades out on top), so the card can
              never lag behind the selected pin the way mode="wait" does when selections outpace the exit animation. */}
          <div className="absolute inset-x-3 bottom-6 z-10">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={selected.partner.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="rounded-[22px] bg-white p-3 shadow-lift ring-1 ring-black/5"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={selected.partner.logo}
                    alt=""
                    className="h-12 w-12 shrink-0 rounded-xl bg-white object-contain ring-1 ring-border"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-extrabold leading-tight">{selected.partner.name}</p>
                    <p className="mt-0.5 flex items-center gap-1 whitespace-nowrap text-[11px] text-muted-foreground">
                      <Clock className="h-3 w-3 shrink-0" />
                      <span className="tabular">{timeWindow}</span>
                    </p>
                  </div>
                  <span className="shrink-0 rounded-xl bg-accent px-2.5 py-1.5 text-lg font-extrabold leading-none tracking-tight text-primary">
                    {rate}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAutoplay(false);
                    setQrOpen(true);
                  }}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-2.5 text-[13px] font-bold text-primary-foreground transition-colors hover:bg-primary-hover focus-ring"
                >
                  <QrCode className="h-4 w-4" />
                  {t("phone.useQr")}
                </button>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* QR screen */}
          <AnimatePresence>
            {qrOpen && (
              <motion.div
                initial={reduceMotion ? { opacity: 0 } : { y: "100%" }}
                animate={reduceMotion ? { opacity: 1 } : { y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { y: "100%" }}
                transition={{ type: "spring", stiffness: 320, damping: 34 }}
                className="absolute inset-0 z-20 flex flex-col bg-white px-5 pb-8 pt-12"
              >
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setQrOpen(false)}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-paper transition-colors hover:bg-muted focus-ring"
                    aria-label={t("phone.back")}
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <p className="text-[15px] font-extrabold tracking-tight">{t("phone.showAtCheckout")}</p>
                </div>

                <div className="mt-5 flex items-center gap-3 rounded-2xl bg-paper p-3">
                  <img src={selected.partner.logo} alt="" className="h-10 w-10 rounded-lg bg-white object-contain" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-extrabold">{selected.partner.name}</p>
                    <p className="text-[11px] text-muted-foreground tabular">{timeWindow}</p>
                  </div>
                  <span className="text-xl font-extrabold tracking-tight text-primary">{rate}</span>
                </div>

                <div className="relative mx-auto mt-6 rounded-3xl bg-white p-4 ring-1 ring-border">
                  <FakeQr seed={selected.partner.id} className="h-44 w-44 text-ink" />
                  {!scanned && !reduceMotion && (
                    <motion.span
                      className="absolute inset-x-3 h-0.5 rounded-full bg-primary shadow-[0_0_12px_2px_hsl(var(--primary)/0.6)]"
                      initial={{ top: "12%" }}
                      animate={{ top: ["12%", "88%", "12%"] }}
                      transition={{ duration: 1.6, ease: "easeInOut", repeat: Infinity }}
                    />
                  )}
                  <AnimatePresence>
                    {scanned && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={spring}
                        className="absolute inset-0 flex items-center justify-center rounded-3xl bg-white/85 backdrop-blur-[2px]"
                      >
                        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-red">
                          <Check className="h-8 w-8" strokeWidth={3} />
                        </span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>

                <p className="mt-5 text-center text-sm font-bold" aria-live="polite">
                  {scanned ? t("phone.scanned") : t("phone.scanning")}
                </p>
                <p className="mx-auto mt-1 max-w-[14rem] text-center text-[11px] leading-snug text-muted-foreground">
                  {t("phone.qrHint")}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <span className="absolute bottom-2 left-1/2 z-30 h-1 w-28 -translate-x-1/2 rounded-full bg-ink/80" />
        </div>
      </div>
    </div>
  );
};

export default PhoneMockup;
