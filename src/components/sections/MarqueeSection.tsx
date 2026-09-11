import { Fragment } from "react";
import PinMark from "@/components/brand/PinMark";
import { useLanguage } from "@/context/LanguageContext";

/** Red ticker with the campaign lines used on diKey's own ads. */
const MarqueeSection = () => {
  const { t } = useLanguage();
  const phrases = [t("marquee.1"), t("marquee.2"), t("marquee.3"), t("marquee.4")];

  // Each row holds the phrases twice so it stays wider than ultra-wide viewports.
  const row = (
    <div className="flex shrink-0 items-center">
      {[...phrases, ...phrases].map((phrase, index) => (
        <Fragment key={index}>
          <span className="whitespace-nowrap px-7 text-xl font-extrabold tracking-tight sm:text-2xl">{phrase}</span>
          <PinMark className="h-9 w-9 shrink-0" fill="transparent" stroke="#fff" glyph="#fff" ringless />
        </Fragment>
      ))}
    </div>
  );

  return (
    <section className="group overflow-hidden bg-primary py-5 text-primary-foreground">
      <p className="sr-only">{phrases.join(" · ")}</p>
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]" aria-hidden="true">
        {row}
        {row}
      </div>
    </section>
  );
};

export default MarqueeSection;
