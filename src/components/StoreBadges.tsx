import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "@/lib/links";

const APP_STORE_BADGE = "https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg";
const GOOGLE_PLAY_BADGE = "https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg";

interface StoreBadgesProps {
  className?: string;
  /** Tailwind height class for both badges */
  size?: string;
}

const StoreBadges = ({ className, size = "h-12" }: StoreBadgesProps) => {
  const { t } = useLanguage();

  const badges = [
    { href: APP_STORE_URL, src: APP_STORE_BADGE, alt: t("store.appStore") },
    { href: GOOGLE_PLAY_URL, src: GOOGLE_PLAY_BADGE, alt: t("store.googlePlay") },
  ];

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      {badges.map((badge) => (
        <a
          key={badge.href}
          href={badge.href}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring rounded-[10px] transition-transform duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
        >
          <img src={badge.src} alt={badge.alt} className={cn("w-auto", size)} decoding="async" />
        </a>
      ))}
    </div>
  );
};

export default StoreBadges;
