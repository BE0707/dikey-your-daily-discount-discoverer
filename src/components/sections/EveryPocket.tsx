import { motion } from "framer-motion";
import { Coffee, Dumbbell, IceCreamCone, PawPrint, Sparkles, UtensilsCrossed, type LucideIcon } from "lucide-react";
import { partners, type CategoryKey, type Partner } from "@/data/partners";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import appImage from "@/assets/appimage.webp";

const ease = [0.22, 1, 0.36, 1] as const;

const inCategory = (...keys: CategoryKey[]) => partners.filter((p) => keys.includes(p.category));

const LogoStack = ({ items, ring = "ring-white" }: { items: Partner[]; ring?: string }) => (
  <div className="flex -space-x-3">
    {items.map((partner) => (
      <img
        key={partner.id}
        src={partner.logo}
        alt={partner.name}
        title={partner.name}
        className={cn(
          "h-11 w-11 rounded-full border border-black/10 bg-white object-contain p-0.5 ring-[3px] transition-transform duration-300 group-hover:-translate-y-1",
          ring,
        )}
        loading="lazy"
        decoding="async"
      />
    ))}
  </div>
);

const EveryPocket = () => {
  const { t } = useLanguage();

  const tiles: { key: CategoryKey; icon: LucideIcon; items: Partner[]; tone: string }[] = [
    { key: "cafe", icon: Coffee, items: inCategory("cafe"), tone: "bg-paper" },
    { key: "restaurant", icon: UtensilsCrossed, items: inCategory("restaurant"), tone: "bg-background ring-1 ring-border" },
    { key: "dessert", icon: IceCreamCone, items: inCategory("dessert"), tone: "bg-background ring-1 ring-border" },
    { key: "spa", icon: Sparkles, items: inCategory("spa"), tone: "bg-paper" },
    { key: "fitness", icon: Dumbbell, items: inCategory("fitness"), tone: "bg-paper" },
    { key: "pet", icon: PawPrint, items: inCategory("pet"), tone: "bg-background ring-1 ring-border" },
  ];

  const more = inCategory("flowers", "stationery", "hotel", "butcher", "pub");

  const reveal = (index: number) => ({
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.6, delay: index * 0.05, ease },
  });

  return (
    <section id="kategoriler" className="bg-background py-24 md:py-32">
      <div className="container-wide">
        <motion.div {...reveal(0)} className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="eyebrow text-primary">{t("pocket.eyebrow")}</p>
            <h2 className="mt-5 text-foreground">
              {t("pocket.title1")}
              <span className="text-primary">{t("pocket.titleK")}</span>
              {t("pocket.title2")}
            </h2>
          </div>
          <p className="max-w-md text-lg text-muted-foreground lg:justify-self-end">{t("pocket.subtitle")}</p>
        </motion.div>

        <div className="mt-14 grid auto-rows-[minmax(11rem,auto)] grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          <motion.figure
            {...reveal(1)}
            className="relative col-span-2 row-span-2 min-h-[24rem] overflow-hidden rounded-[32px] bg-black"
          >
            <img
              src={appImage}
              alt={t("pocket.imageAlt")}
              className="absolute inset-0 h-full w-full object-cover object-[50%_35%]"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent p-6 pt-24 sm:p-8 sm:pt-28">
              <figcaption className="max-w-sm text-xl font-bold leading-snug text-white sm:text-2xl">
                {t("pocket.imageCaption")}
              </figcaption>
            </div>
          </motion.figure>

          {tiles.map((tile, index) => (
            <motion.article
              key={tile.key}
              {...reveal(index + 2)}
              whileHover={{ y: -4 }}
              className={cn(
                "group flex flex-col justify-between rounded-[20px] p-5 transition-shadow duration-300 hover:shadow-lift sm:p-6",
                tile.tone,
              )}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-white transition-all duration-300 group-hover:-rotate-6 group-hover:bg-primary">
                <tile.icon className="h-5 w-5" />
              </span>
              <div className="mt-8">
                <h3 className="text-lg font-extrabold text-foreground sm:text-xl">{t(`category.${tile.key}`)}</h3>
                <div className="mt-3">
                  <LogoStack items={tile.items} ring={tile.tone.includes("paper") ? "ring-paper" : "ring-background"} />
                </div>
              </div>
            </motion.article>
          ))}

          <motion.article
            {...reveal(8)}
            className="group relative col-span-2 flex flex-col justify-between gap-6 overflow-hidden rounded-[20px] bg-primary p-6 text-primary-foreground sm:p-7"
          >
            <div className="max-w-md">
              <h3 className="text-2xl font-extrabold">{t("pocket.more.title")}</h3>
              <p className="mt-2 text-sm text-white/80">{t("pocket.more.desc")}</p>
            </div>
            <LogoStack items={more} ring="ring-primary" />
          </motion.article>
        </div>
      </div>
    </section>
  );
};

export default EveryPocket;
