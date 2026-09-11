import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import ad1 from "@/assets/Adversiting/1.jpeg";
import ad2 from "@/assets/Adversiting/2.jpeg";
import ad3 from "@/assets/Adversiting/3.jpeg";
import ad4 from "@/assets/Adversiting/4.jpeg";
import ad5 from "@/assets/Adversiting/5.jpeg";
import ad6 from "@/assets/Adversiting/6.jpeg";
import ad8 from "@/assets/Adversiting/8.jpeg";

const ads = [ad1, ad2, ad3, ad4, ad5, ad6, ad8];

const AdShowcase = () => {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const updateEdges = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setEdges({
      start: track.scrollLeft <= 4,
      end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [updateEdges]);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.querySelector("li");
    if (!track || !card) return;
    track.scrollBy({ left: direction * (card.getBoundingClientRect().width + 16), behavior: reduceMotion ? "auto" : "smooth" });
  };

  const arrow = "flex h-12 w-12 items-center justify-center rounded-full border border-ink/15 bg-background text-foreground transition-all duration-200 hover:border-ink hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-30 focus-ring";

  return (
    <section className="overflow-hidden bg-paper py-24 md:py-32">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="eyebrow text-primary">{t("ads.eyebrow")}</p>
            <h2 className="mt-5 max-w-2xl text-foreground">{t("ads.title")}</h2>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">{t("ads.subtitle")}</p>
          </div>
          <div className="flex gap-2">
            <button type="button" className={arrow} onClick={() => scrollByCard(-1)} disabled={edges.start} aria-label={t("ads.prev")}>
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" className={arrow} onClick={() => scrollByCard(1)} disabled={edges.end} aria-label={t("ads.next")}>
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </motion.div>

        <ul
          ref={trackRef}
          onScroll={updateEdges}
          // On wide screens the row bleeds past the container to the right edge of the viewport
          className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:-ml-12 lg:mr-[min(-3rem,calc((72rem_-_100vw)/2_-_3rem))] lg:scroll-px-12 lg:px-12 lg:pb-14"
          tabIndex={0}
          aria-label={t("ads.title")}
        >
          {ads.map((src, index) => (
            <li
              key={src}
              className={cn(
                "group w-[78%] shrink-0 snap-start sm:w-[44%] lg:w-[23rem]",
                index % 2 === 1 && "lg:translate-y-8",
              )}
            >
              <div className="overflow-hidden rounded-[24px] bg-muted shadow-soft ring-1 ring-black/5 transition-shadow duration-300 group-hover:shadow-lift">
                <img
                  src={src}
                  alt={t("ads.alt")}
                  width={1080}
                  height={1350}
                  className="aspect-[4/5] h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default AdShowcase;
