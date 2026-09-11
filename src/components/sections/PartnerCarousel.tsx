import { partners } from "@/data/partners";
import { useLanguage } from "@/context/LanguageContext";

const PartnerCarousel = () => {
  const { t } = useLanguage();

  return (
    <section aria-labelledby="partners-title" className="border-y border-border bg-background">
      <div className="container-wide flex flex-col gap-6 py-8 lg:flex-row lg:items-center lg:gap-10">
        <p id="partners-title" className="shrink-0 text-sm font-semibold leading-snug text-muted-foreground lg:max-w-[11rem]">
          {t("partners.title")}
        </p>

        <div className="group relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          {/* Spacing sits inside each item (not `gap`) so the -50% loop lands exactly on the duplicate */}
          <ul className="flex w-max animate-partner-scroll group-hover:[animation-play-state:paused]">
            {[...partners, ...partners].map((partner, index) => (
              <li key={`${partner.id}-${index}`} className="pr-4" aria-hidden={index >= partners.length || undefined}>
                <div
                  className="flex h-16 w-28 items-center justify-center rounded-xl border border-border bg-white p-2 transition duration-300 hover:-translate-y-0.5 hover:shadow-soft md:grayscale md:hover:grayscale-0"
                  title={partner.name}
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-h-full max-w-full object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default PartnerCarousel;
