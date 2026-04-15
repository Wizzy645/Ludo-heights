export const BRAND = {
  gold: "#C9A84C",
  goldLight: "#E8CC7A",
  goldDark: "#A07828",
  navy: "#0A1628",
  navyMid: "#132240",
  navyLight: "#1E3560",
  white: "#FFFFFF",
  offWhite: "#F7F4EE",
  champagne: "#F0E6C8",
  slate: "#8C99AB",
  errorRed: "#C0392B",
  successGreen: "#1A7A4A",
};

export const PROPERTIES = [
  {
    id: "amber-city-standard",
    tier: "LAND BANKING",
    name: "Amber City — Standard Plot",
    location: "Igwuruta-Ali, Rivers State",
    price: "₦788,888",
    priceTag: "from ₦788,888",
    badge: "HIGH YIELD",
    badgeColor: BRAND.gold,
    description:
      "Strategically positioned land banking plots in a rapidly appreciating corridor. Ideal for mid-term capital growth.",
    highlights: ["Registered Survey", "Dry Land", "Proximity to Airport Road", "Flexible Payment Plans"],
    icon: "land",
  },
  {
    id: "elite-villa",
    tier: "BUY & BUILD",
    name: "Elite Villa Estate",
    location: "Eneka, Port Harcourt",
    price: "₦3,800,000",
    priceTag: "from ₦3,800,000",
    badge: "PRIME",
    badgeColor: "#2E6DA4",
    description:
      "Premium buy-and-build plots in Eneka's most coveted urban estate. Infrastructure-ready with all off-plan amenities.",
    highlights: ["C of O Title", "Road Network", "Drainage & Perimeter Fencing", "Power Infrastructure"],
    icon: "build",
  },
  {
    id: "concord-residence",
    tier: "LUXURY APARTMENT",
    name: "Concord Residence",
    location: "Rumuibekwe, Port Harcourt",
    price: "From ₦60,000,000",
    priceTag: "₦60M – ₦75M",
    badge: "EXCLUSIVE",
    badgeColor: BRAND.goldDark,
    description:
      "An address of distinction. 2 & 3-bedroom apartments and a signature penthouse in Port Harcourt's most prestigious residential enclave.",
    highlights: ["2-Bed: ₦60M", "3-Bed: ₦67M", "Penthouse: ₦75M", "Mortgage Financing Available"],
    icon: "residence",
  },
  {
    id: "concord-penthouse",
    tier: "ULTRA LUXURY",
    name: "Concord Residence — Penthouse",
    location: "Rumuibekwe, Port Harcourt",
    price: "₦75,000,000",
    priceTag: "₦75M — Limited Units",
    badge: "WAITLIST",
    badgeColor: "#7B2D8B",
    description:
      "Rooftop penthouse with panoramic city views. An ultra-rare offering for the discerning few. Inquire for private viewing.",
    highlights: ["Rooftop Garden", "Panoramic City Views", "Private Concierge", "Only 4 Units Total"],
    icon: "penthouse",
  },
  {
    id: "unlisted-portfolio",
    tier: "OFF-MARKET",
    name: "Unlisted Luxury Portfolio",
    location: "Multiple Locations, Nigeria",
    price: "Confidential",
    priceTag: "By Private Inquiry Only",
    badge: "PRIVATE",
    badgeColor: "#1A1A2E",
    description:
      "Access our off-market inventory reserved for verified high-net-worth investors. Not listed publicly.",
    highlights: ["Abuja & Lagos Listings", "Commercial Plots", "Bulk Investor Pricing", "NDA Required"],
    icon: "private",
  },
] as const;

export type FieldName = "fullName" | "email" | "phone" | "propertyInterest";

export interface FormData {
  fullName: string;
  email: string;
  phone: string;
  propertyInterest: string;
}

export interface FormErrors {
  fullName: string;
  email: string;
  phone: string;
  propertyInterest: string;
}

export interface TouchedFields {
  fullName: boolean;
  email: boolean;
  phone: boolean;
  propertyInterest: boolean;
}

export type Property = (typeof PROPERTIES)[number];

const VALIDATORS = {
  fullName: /^[a-zA-Z\s'\-\.]{3,80}$/,
  email: /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/, 
  phone: /^\+?[0-9\s\-\(\)]{7,20}$/, 
  nigerianPhone: /^\+234[0-9]{10}$/, 
};

export function formatNigerianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("0") && digits.length <= 11) {
    return "+234" + digits.slice(1);
  }
  if (digits.startsWith("234")) {
    return "+" + digits;
  }
  if (!raw.startsWith("+")) return raw;
  return raw;
}

export function validateField(name: FieldName, value: string): string {
  switch (name) {
    case "fullName":
      if (!value.trim()) return "Full name is required.";
      if (!VALIDATORS.fullName.test(value.trim())) {
        return "Please enter a valid full name (letters, spaces, hyphens only).";
      }
      if (value.trim().split(/\s+/).length < 2) return "Please enter both first and last name.";
      return "";
    case "email":
      if (!value.trim()) return "Email address is required.";
      if (!VALIDATORS.email.test(value.trim())) {
        return "Please enter a valid email address (e.g. john@example.com).";
      }
      return "";
    case "phone":
      if (!value.trim()) return "Phone number is required.";
      const formatted = formatNigerianPhone(value.trim());
      if (!VALIDATORS.nigerianPhone.test(formatted) && !VALIDATORS.phone.test(value.trim())) {
        return "Enter a valid phone number. Nigerian numbers: +234XXXXXXXXXX.";
      }
      return "";
    case "propertyInterest":
      if (!value) return "Please select a property of interest.";
      return "";
    default:
      return "";
  }
}
