import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import logo from "@/assets/horizontalLogoNoBG.png";
import LanguageSwitch from "@/components/LanguageSwitch";
import StoreBadges from "@/components/StoreBadges";
import { useLanguage } from "@/context/LanguageContext";
import { BUSINESS_LOGIN_URL } from "@/lib/links";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "/#nasil-kullanilir", label: t("nav.howItWorks") },
    { href: "/#firsat-saatleri", label: t("nav.hours") },
    { href: "/#isletmeler", label: t("nav.business") },
    { href: "/#sss", label: t("nav.faq") },
  ];

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300",
        scrolled || isOpen
          ? "border-b border-border/80 bg-background/85 shadow-[0_8px_30px_-20px_rgba(0,0,0,0.25)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav className="container-wide flex h-[4.5rem] items-center justify-between gap-6" aria-label="diKey">
        <Link to="/" className="shrink-0 rounded-md focus-ring" onClick={() => setIsOpen(false)}>
          <img src={logo} alt="diKey" className="h-11 w-auto" width={683} height={365} />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-3.5 py-2 text-sm font-semibold text-foreground/70 transition-colors duration-200 hover:bg-paper hover:text-foreground focus-ring"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <LanguageSwitch />
          <a
            href={BUSINESS_LOGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full px-3.5 py-2 text-sm font-semibold text-foreground/70 transition-colors hover:text-foreground focus-ring"
          >
            {t("nav.businessLogin")}
          </a>
          <a
            href="/#indir"
            className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-red transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-hover focus-ring"
          >
            {t("nav.download")}
          </a>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <LanguageSwitch />
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-paper focus-ring"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={t("nav.menu")}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border/60 lg:hidden"
          >
            <div className="container-wide pb-8 pt-4">
              <ul>
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index }}
                    className="border-b border-border/60"
                  >
                    <a
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="block py-4 text-2xl font-extrabold tracking-tight text-foreground"
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <a
                href={BUSINESS_LOGIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-foreground"
              >
                {t("nav.businessLogin")}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <StoreBadges className="mt-6" size="h-12" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
