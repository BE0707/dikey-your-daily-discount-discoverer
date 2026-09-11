import { Helmet } from "react-helmet-async";
import { useMemo } from "react";
import { useLanguage } from "@/context/LanguageContext";
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import PartnerCarousel from "@/components/sections/PartnerCarousel";
import HowItWorks from "@/components/sections/HowItWorks";
import MarqueeSection from "@/components/sections/MarqueeSection";
import DiscountHours from "@/components/sections/DiscountHours";
import EveryPocket from "@/components/sections/EveryPocket";
import AdShowcase from "@/components/sections/AdShowcase";
import ForBusiness from "@/components/sections/ForBusiness";
import FAQ from "@/components/sections/FAQ";
import CTASection from "@/components/sections/CTASection";
import Footer from "@/components/layout/Footer";
import { FAQ_KEYS } from "@/data/faq";
import { APP_STORE_URL, CONTACT_EMAIL, GOOGLE_PLAY_URL, SITE_URL } from "@/lib/links";

const OG_IMAGE = `${SITE_URL}/og-image.png`;

const seoContent = {
  tr: {
    title: "diKey - Antalya'da Anlık İndirimler | QR ile Kasada İndirim",
    description:
      "Antalya'nın seçkin kafe, restoran ve işletmelerinde zamana özel anlık indirimler. QR kodunu okut, anında tasarruf et. diKey'i ücretsiz indir.",
    keywords:
      "antalya indirim, antalya fırsat, indirim uygulaması, QR kod indirim, diKey, konyaaltı kafe indirimi, antalya restoran fırsatları, anlık indirim",
    ogTitle: "diKey - Antalya'da Anlık İndirimler | QR ile Kasada İndirim",
    ogDescription:
      "Antalya'nın seçkin kafe, restoran ve işletmelerinde zamana özel anlık indirimler. QR kodunu okut, anında tasarruf et.",
    ogImageAlt: "diKey uygulaması: Antalya'da anlık indirimler, QR ile kasada indirim",
    locale: "tr_TR",
    orgDescription: "Antalya'da işletmelerin saate özel indirimlerini QR kod ile kasada sunan anlık indirim platformu.",
  },
  en: {
    title: "diKey - Instant Deals in Antalya | QR Discounts at Checkout",
    description:
      "Time-limited instant discounts at hand-picked cafés, restaurants and venues in Antalya. Scan your QR code and save on the spot. Download diKey for free.",
    keywords:
      "antalya discount, antalya deals, discount app, QR code discount, diKey, konyaalti cafe deals, antalya restaurant deals, instant discount",
    ogTitle: "diKey - Instant Deals in Antalya | QR Discounts at Checkout",
    ogDescription:
      "Time-limited instant discounts at hand-picked cafés, restaurants and venues in Antalya. Scan your QR code and save on the spot.",
    ogImageAlt: "The diKey app: instant deals in Antalya, QR discounts at checkout",
    locale: "en_US",
    orgDescription: "An instant discount platform for Antalya: time-limited venue deals, redeemed at checkout with a QR code.",
  },
  de: {
    title: "diKey - Sofortrabatte in Antalya | QR-Rabatt an der Kasse",
    description:
      "Zeitlich begrenzte Sofortrabatte in ausgewählten Cafés, Restaurants und Betrieben in Antalya. QR-Code scannen und sofort sparen. diKey kostenlos laden.",
    keywords:
      "antalya rabatt, antalya angebote, rabatt app, QR-code rabatt, diKey, konyaalti café rabatt, antalya restaurant angebote, sofortrabatt",
    ogTitle: "diKey - Sofortrabatte in Antalya | QR-Rabatt an der Kasse",
    ogDescription:
      "Zeitlich begrenzte Sofortrabatte in ausgewählten Cafés, Restaurants und Betrieben in Antalya. QR-Code scannen und sofort sparen.",
    ogImageAlt: "Die diKey-App: Sofortrabatte in Antalya, QR-Rabatt an der Kasse",
    locale: "de_DE",
    orgDescription: "Sofortrabatt-Plattform für Antalya: zeitlich begrenzte Angebote von Betrieben, eingelöst per QR-Code an der Kasse.",
  },
};

const Index = () => {
  const { language, t } = useLanguage();
  const seo = seoContent[language];

  const schemaMarkup = useMemo(() => {
    const organization = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "diKey",
      legalName: "Discounturkey İnternet Hizmetleri İletişim ve Pazarlama A.Ş.",
      alternateName: "diKey - Her Saat Bir Fırsat",
      url: SITE_URL,
      logo: `${SITE_URL}/icon-512.png`,
      description: seo.orgDescription,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Konyaaltı",
        addressRegion: "Antalya",
        addressCountry: "TR",
      },
      contactPoint: {
        "@type": "ContactPoint",
        email: CONTACT_EMAIL,
        contactType: "customer service",
      },
      sameAs: [APP_STORE_URL.split("?")[0], GOOGLE_PLAY_URL],
    };

    // No aggregateRating: publish one only when it comes from real store reviews.
    const mobileApp = {
      "@context": "https://schema.org",
      "@type": "MobileApplication",
      name: "diKey",
      applicationCategory: "ShoppingApplication",
      operatingSystem: "iOS, Android",
      offers: { "@type": "Offer", price: "0", priceCurrency: "TRY" },
      description: seo.ogDescription,
      image: OG_IMAGE,
      installUrl: [APP_STORE_URL, GOOGLE_PLAY_URL],
    };

    const stripTokens = (text: string) =>
      text.replace("{privacyLink}", t("faq.privacyLinkText")).replace("{termsLink}", t("faq.termsLinkText"));

    const faq = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ_KEYS.map((key) => ({
        "@type": "Question",
        name: t(`faq.q${key}`),
        acceptedAnswer: { "@type": "Answer", text: stripTokens(t(`faq.a${key}`)) },
      })),
    };

    return [organization, mobileApp, faq];
  }, [seo, t]);

  return (
    <>
      {/* Only language-dependent tags live here; the invariant OG/Twitter tags are static in index.html */}
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta name="keywords" content={seo.keywords} />
        <meta property="og:title" content={seo.ogTitle} />
        <meta property="og:description" content={seo.ogDescription} />
        <meta property="og:locale" content={seo.locale} />
        <meta property="og:image:alt" content={seo.ogImageAlt} />
        <meta name="twitter:title" content={seo.ogTitle} />
        <meta name="twitter:description" content={seo.ogDescription} />
        <link rel="canonical" href={`${SITE_URL}/`} />
      </Helmet>

      {schemaMarkup.map((schema) => (
        <script key={schema["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      <Navbar />
      <main>
        <HeroSection />
        <PartnerCarousel />
        <HowItWorks />
        <MarqueeSection />
        <DiscountHours />
        <EveryPocket />
        <AdShowcase />
        <ForBusiness />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
    </>
  );
};

export default Index;
