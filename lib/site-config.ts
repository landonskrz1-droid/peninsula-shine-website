import {
  Building2,
  CalendarCheck,
  ClipboardCheck,
  Droplets,
  Grid2x2,
  HardHat,
  Home,
  MapPin,
  Rows3,
  SprayCan,
  Store,
  SunMedium,
  Users,
  Waves,
  type LucideIcon,
} from "lucide-react";

export const siteConfig = {
  name: "Peninsula Shine",
  tagline: "Bringing the Outside In.",
  owner: "Kolsen Orton",
  phone: "231-883-5432",
  phoneHref: "tel:+12318835432",
  email: "peninsulashinetc@gmail.com",
  emailHref: "mailto:peninsulashinetc@gmail.com",
  city: "Traverse City",
  state: "Michigan",
  stateAbbr: "MI",
  minimumCharge: 100,
  url: "https://peninsulashine.com",
};

export const businessHours = [
  { days: "Monday – Friday", hours: "8:00 AM – 8:00 PM" },
  { days: "Saturday", hours: "9:00 AM – 8:00 PM" },
  { days: "Sunday", hours: "Closed" },
];

export const serviceAreas = [
  "Traverse City",
  "Interlochen",
  "Kingsley",
  "Lake Ann",
  "Northport",
  "Elk Rapids",
  "Suttons Bay",
  "Williamsburg",
  "Peninsula Township",
];

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    title: "Residential Window Cleaning",
    description:
      "Interior and exterior window cleaning that brings natural light back into your home.",
    icon: Home,
  },
  {
    title: "Commercial Window Cleaning",
    description:
      "Professional window cleaning that keeps storefronts and office buildings looking sharp.",
    icon: Building2,
  },
  {
    title: "Interior Window Cleaning",
    description:
      "Streak-free interior glass, sills, and frames cleaned with care.",
    icon: SprayCan,
  },
  {
    title: "Exterior Window Cleaning",
    description:
      "Exterior glass cleared of dust, pollen, and weather so your view stays clear.",
    icon: SunMedium,
  },
  {
    title: "Screen Cleaning",
    description:
      "Window screens washed and rinsed clean of dust and debris.",
    icon: Grid2x2,
  },
  {
    title: "Track Cleaning",
    description:
      "Window tracks cleared of built-up dirt and grime for smoother operation.",
    icon: Rows3,
  },
  {
    title: "Storefront Window Cleaning",
    description:
      "Regular storefront cleaning that keeps your entrance welcoming to customers.",
    icon: Store,
  },
  {
    title: "Office Building Window Cleaning",
    description:
      "Scheduled window cleaning for office buildings of any size.",
    icon: Building2,
  },
  {
    title: "Multi-Unit Property Window Cleaning",
    description:
      "Dependable window cleaning for apartment complexes and multi-unit properties.",
    icon: Rows3,
  },
  {
    title: "Post Construction Window Cleaning",
    description:
      "Construction dust, stickers, and residue removed after a build or remodel.",
    icon: HardHat,
  },
  {
    title: "Residential Soft Washing",
    description:
      "Low-pressure exterior washing that lifts dirt and grime without damaging surfaces.",
    icon: Droplets,
  },
  {
    title: "Gutter Cleaning",
    description:
      "Gutters cleared of debris to keep water flowing away from your home.",
    icon: Waves,
  },
];

export type WhyChooseUsItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const whyChooseUs: WhyChooseUsItem[] = [
  {
    title: "Family Owned",
    description:
      "Owned and operated by two cousins who treat every property with personal care.",
    icon: Users,
  },
  {
    title: "Attention to Detail",
    description:
      "Every window, sill, and track is cleaned like it's our own home.",
    icon: SprayCan,
  },
  {
    title: "Reliable Scheduling",
    description:
      "Straightforward scheduling and dependable arrival times, every visit.",
    icon: CalendarCheck,
  },
  {
    title: "Free Estimates",
    description:
      "No-obligation, custom quotes for every home and business.",
    icon: ClipboardCheck,
  },
  {
    title: "Northern Michigan Local",
    description:
      "Proudly based in Traverse City and serving the Grand Traverse region.",
    icon: MapPin,
  },
];

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    question: "Do you provide free estimates?",
    answer: "Yes. Every estimate is free, with no obligation to book.",
  },
  {
    question: "Do you clean interior and exterior windows?",
    answer: "Yes, we clean both interior and exterior windows on every job.",
  },
  {
    question: "Do you clean commercial buildings?",
    answer:
      "Yes, we service storefronts, office buildings, and multi-unit commercial properties.",
  },
  {
    question: "Do you remove hard water stains?",
    answer: "Yes, we treat hard water stains and mineral buildup on glass.",
  },
  {
    question: "How often should windows be cleaned?",
    answer:
      "It depends on the property. Many homes are cleaned annually or bi-annually, while some businesses prefer monthly service.",
  },
];
