import hamsitava from "@/assets/PartnerLogos/61Hamsitava.png";
import antalyaPet from "@/assets/PartnerLogos/AntalyaPet.png";
import badlands from "@/assets/PartnerLogos/Badlands.jpg";
import bemilyFamily from "@/assets/PartnerLogos/BemilyFamily.png";
import bostonDrinkDessert from "@/assets/PartnerLogos/BostonDrinkDessert.png";
import kasapHasan from "@/assets/PartnerLogos/KasapHasan.png";
import luckyMonkey from "@/assets/PartnerLogos/LuckyMonkey.png";
import milaFlowers from "@/assets/PartnerLogos/Milaflowers.jpg";
import ottoBrosBurger from "@/assets/PartnerLogos/OttoBrosBurger.png";
import pusulaKirtasiye from "@/assets/PartnerLogos/Pusulakırtasiye.png";
import therabliss from "@/assets/PartnerLogos/therabliss.png";
import understone from "@/assets/PartnerLogos/Understone.png";
import vipTrainingClub from "@/assets/PartnerLogos/VipTrainingClub.png";
import yogart from "@/assets/PartnerLogos/YogartFrozenYogurt.png";

export type CategoryKey =
  | "cafe"
  | "restaurant"
  | "dessert"
  | "spa"
  | "fitness"
  | "pet"
  | "flowers"
  | "stationery"
  | "hotel"
  | "butcher"
  | "pub";

export interface Partner {
  id: string;
  name: string;
  logo: string;
  category: CategoryKey;
}

/** Partner venues whose logos are published on the site. The hero stat counts this list. */
export const partners: Partner[] = [
  { id: "bemily", name: "Bemily Family Cafe", logo: bemilyFamily, category: "cafe" },
  { id: "understone", name: "Understone Coffee Konyaaltı", logo: understone, category: "cafe" },
  { id: "therabliss", name: "Therabliss SPA & Masaj", logo: therabliss, category: "spa" },
  { id: "antalyapet", name: "AntalyaPet Liman", logo: antalyaPet, category: "pet" },
  { id: "pusula", name: "Pusula Kırtasiye Kültür", logo: pusulaKirtasiye, category: "stationery" },
  { id: "mila", name: "Mila Flowers", logo: milaFlowers, category: "flowers" },
  { id: "ottobros", name: "Otto Bros Burger", logo: ottoBrosBurger, category: "restaurant" },
  { id: "hamsitava", name: "61 Hamsi Tava", logo: hamsitava, category: "restaurant" },
  { id: "boston", name: "Boston Drink & Dessert", logo: bostonDrinkDessert, category: "dessert" },
  { id: "yogart", name: "Yogart Frozen Yogurt", logo: yogart, category: "dessert" },
  { id: "vip", name: "VIP Training Club", logo: vipTrainingClub, category: "fitness" },
  { id: "luckymonkey", name: "Lucky Monkey Hotel", logo: luckyMonkey, category: "hotel" },
  { id: "kasaphasan", name: "Kasap Hasan", logo: kasapHasan, category: "butcher" },
  { id: "badlands", name: "Badlands Bistro Pub", logo: badlands, category: "pub" },
];

export const partnerById = (id: string) => {
  const partner = partners.find((p) => p.id === id);
  if (!partner) throw new Error(`Unknown partner: ${id}`);
  return partner;
};

export interface Deal {
  partner: Partner;
  /** Discount in percent */
  rate: number;
  /** Minutes after midnight, Europe/Istanbul. `end` may be 1440 (midnight). */
  start: number;
  end: number;
}

const h = (hours: number, minutes = 0) => hours * 60 + minutes;

/**
 * Showcase deals for the interactive demos. Rates are the ones already published on the
 * site; time windows are illustrative (the UI says so). Bemily's 09:00–24:00 window
 * matches the app screenshot in `appimage.png`.
 */
export const showcaseDeals: Deal[] = [
  { partner: partnerById("bemily"), rate: 10, start: h(9), end: h(24) },
  { partner: partnerById("antalyapet"), rate: 15, start: h(10), end: h(14) },
  { partner: partnerById("therabliss"), rate: 25, start: h(11), end: h(16) },
  { partner: partnerById("understone"), rate: 10, start: h(13), end: h(18) },
  { partner: partnerById("pusula"), rate: 25, start: h(15), end: h(20) },
  { partner: partnerById("mila"), rate: 10, start: h(17), end: h(22) },
];

export const isDealOpen = (deal: Deal, minutes: number) => minutes >= deal.start && minutes < deal.end;
