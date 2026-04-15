import { useState, useRef, useEffect } from "react";
import {
  type FieldName,
  type FormData,
  type FormErrors,
  type TouchedFields,
  validateField,
} from "./lib/realEstate";
import {
  PremiumArrowLeft,
  PremiumArrowRight,
  PremiumCheckIcon,
  PremiumDiamondIcon,
  PremiumFlagNigeria,
  PremiumLocationIcon,
  PremiumPhoneIcon,
  PremiumPropertyIcon,
  PremiumShieldIcon,
  PremiumStepNumber,
  PremiumTrustIcon,
  PremiumWarningIcon,
} from "./components/premium-icons";

function CheckIcon() {
  return <PremiumCheckIcon className="w-5 h-5" />;
}

function ShieldIcon() {
  return <PremiumShieldIcon className="w-4 h-4" />;
}

// ─── Brand Constants ──────────────────────────────────────────────────────────
const BRAND = {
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

// ─── Property Inventory Data ──────────────────────────────────────────────────
const PROPERTIES = [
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
];

// ─── Property Card Component ──────────────────────────────────────────────────
function PropertyCard({
  property,
  selected,
  onSelect,
}: {
  property: (typeof PROPERTIES)[0];
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="w-full text-left transition-all duration-300 focus:outline-none group premium-card-button"
      aria-pressed={selected}
    >
      <div
        style={{
          background: selected
            ? `linear-gradient(135deg, rgba(30,53,96,0.98) 0%, rgba(19,34,64,0.98) 100%)`
            : `linear-gradient(135deg, rgba(10,22,40,0.72) 0%, rgba(19,34,64,0.58) 100%)`,
          border: selected ? `2px solid rgba(201,168,76,0.85)` : `2px solid rgba(201,168,76,0.16)`,
          borderRadius: "18px",
          padding: "18px",
          boxShadow: selected
            ? `0 0 0 1px rgba(201,168,76,0.08), 0 18px 40px rgba(0,0,0,0.28), inset 0 0 40px rgba(201,168,76,0.05)`
            : "none",
          transition: "all 0.3s ease",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "0 auto auto 0",
            width: "100%",
            height: "3px",
            background: selected
              ? `linear-gradient(90deg, ${BRAND.goldLight}, ${BRAND.gold}, ${BRAND.goldDark})`
              : `linear-gradient(90deg, rgba(201,168,76,0.35), rgba(201,168,76,0.05))`,
            opacity: selected ? 1 : 0.65,
          }}
        />
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "16px",
                background: selected
                  ? `linear-gradient(135deg, rgba(201,168,76,0.2) 0%, rgba(201,168,76,0.06) 100%)`
                  : `rgba(255,255,255,0.04)`,
                border: selected ? `1px solid rgba(201,168,76,0.38)` : `1px solid rgba(255,255,255,0.08)`,
                boxShadow: selected ? `inset 0 0 24px rgba(201,168,76,0.08)` : "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <PremiumPropertyIcon kind={property.icon} className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <span
                  style={{
                    fontSize: "9px",
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 700,
                    letterSpacing: "1.5px",
                    color: property.badgeColor,
                    background: `${property.badgeColor}22`,
                    border: `1px solid ${property.badgeColor}44`,
                    borderRadius: "3px",
                    padding: "2px 7px",
                  }}
                >
                  {property.badge}
                </span>
                <span
                  style={{
                    fontSize: "9px",
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 600,
                    letterSpacing: "1.2px",
                    color: BRAND.slate,
                  }}
                >
                  {property.tier}
                </span>
              </div>
              <h3
                style={{
                  fontFamily: "Cormorant Garamond, serif",
                  fontSize: "16px",
                  fontWeight: 600,
                  color: selected ? BRAND.goldLight : BRAND.white,
                  lineHeight: 1.3,
                  marginBottom: "2px",
                }}
              >
                {property.name}
              </h3>
              <p
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "11px",
                  color: BRAND.slate,
                  marginBottom: "6px",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <PremiumLocationIcon className="w-4 h-4 flex-shrink-0" />
                <span>{property.location}</span>
              </p>
              <p
                style={{
                  fontFamily: "Cormorant Garamond, serif",
                  fontSize: "17px",
                  fontWeight: 600,
                  color: BRAND.gold,
                  letterSpacing: "0.3px",
                }}
              >
                {property.priceTag}
              </p>
            </div>
          </div>
          <div
            style={{
              width: "24px",
              height: "24px",
              borderRadius: "50%",
              border: selected ? `2px solid ${BRAND.goldLight}` : `2px solid rgba(201,168,76,0.25)`,
              background: selected ? `linear-gradient(135deg, ${BRAND.goldLight} 0%, ${BRAND.gold} 100%)` : "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              transition: "all 0.3s ease",
              color: BRAND.navy,
              marginTop: "2px",
              boxShadow: selected ? `0 0 0 4px rgba(201,168,76,0.12)` : "none",
            }}
          >
            {selected && <CheckIcon />}
          </div>
        </div>

        {selected && (
          <div
            style={{
              marginTop: "12px",
              paddingTop: "12px",
              borderTop: `1px solid rgba(201,168,76,0.2)`,
            }}
          >
            <p
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "12px",
                color: "#A0AEC0",
                lineHeight: 1.6,
                marginBottom: "10px",
              }}
            >
              {property.description}
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {property.highlights.map((h, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <PremiumDiamondIcon className="w-2.5 h-2.5" />
                  <span
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "11px",
                      color: BRAND.champagne,
                    }}
                  >
                    {h}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </button>
  );
}

// ─── Input Field Component ────────────────────────────────────────────────────
function FormField({
  label,
  name,
  type = "text",
  value,
  placeholder,
  error,
  touched,
  onChange,
  onBlur,
  required,
  hint,
  prefix,
}: {
  label: string;
  name: FieldName;
  type?: string;
  value: string;
  placeholder?: string;
  error: string;
  touched: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur: () => void;
  required?: boolean;
  hint?: string;
  prefix?: React.ReactNode;
}) {
  const hasError = touched && error;
  const isValid = touched && !error && value.trim();

  return (
    <div className="space-y-1.5">
      <label
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: "11px",
          fontWeight: 600,
          letterSpacing: "1.5px",
          textTransform: "uppercase" as const,
          color: hasError ? BRAND.errorRed : BRAND.gold,
          display: "block",
        }}
      >
        {label}
        {required && <span style={{ color: BRAND.gold, marginLeft: "4px" }}>*</span>}
      </label>

      <div className="relative">
        {prefix && (
          <div
            className="absolute left-0 top-0 bottom-0 flex items-center px-3"
            style={{
              borderRight: `1px solid rgba(201,168,76,0.3)`,
              color: BRAND.slate,
              fontSize: "13px",
              fontFamily: "Inter, sans-serif",
              zIndex: 1,
            }}
          >
            {prefix}
          </div>
        )}
        <input
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={name === "email" ? "email" : name === "phone" ? "tel" : "name"}
          style={{
            width: "100%",
            background: "rgba(10,22,40,0.6)",
            border: `1px solid ${hasError ? BRAND.errorRed : isValid ? BRAND.successGreen : "rgba(201,168,76,0.25)"}`,
            borderRadius: "8px",
            padding: prefix ? "13px 44px 13px 80px" : "13px 44px 13px 16px",
            fontFamily: "Inter, sans-serif",
            fontSize: "14px",
            color: BRAND.white,
            outline: "none",
            transition: "all 0.2s ease",
            boxSizing: "border-box" as const,
          }}
          onFocus={(e) => {
            e.target.style.border = `1px solid ${BRAND.gold}`;
            e.target.style.boxShadow = `0 0 0 3px rgba(201,168,76,0.15)`;
          }}
          onBlurCapture={(e) => {
            e.target.style.border = `1px solid ${hasError ? BRAND.errorRed : isValid ? BRAND.successGreen : "rgba(201,168,76,0.25)"}`;
            e.target.style.boxShadow = "none";
          }}
        />
        {/* Status icon */}
        <div
          className="absolute right-3 top-1/2 -translate-y-1/2"
          style={{ color: hasError ? BRAND.errorRed : isValid ? BRAND.successGreen : "transparent" }}
        >
          {hasError ? <PremiumWarningIcon className="w-5 h-5" /> : isValid ? <PremiumCheckIcon className="w-5 h-5" /> : null}
        </div>
      </div>

      {hasError && (
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "11px",
            color: BRAND.errorRed,
            marginTop: "4px",
          }}
        >
          <span className="inline-flex align-middle mr-1.5">
            <PremiumWarningIcon className="w-4 h-4" />
          </span>
          {error}
        </p>
      )}
      {hint && !hasError && (
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "11px",
            color: BRAND.slate,
            marginTop: "4px",
          }}
        >
          {hint}
        </p>
      )}
    </div>
  );
}

// ─── Trust Badges ─────────────────────────────────────────────────────────────
function TrustBadges() {
  const badges = [
    { kind: "shield", label: "256-bit Encrypted" },
    { kind: "no-spam", label: "No Spam. Ever." },
    { kind: "document", label: "FRCN Registered" },
    { kind: "bolt", label: "Response Within 2hrs" },
  ];
  return (
    <div className="flex flex-wrap justify-center gap-4 mt-4">
      {badges.map((b, i) => (
        <div key={i} className="flex items-center gap-1.5">
          <PremiumTrustIcon kind={b.kind} className="w-4 h-4" />
          <span
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "10px",
              fontWeight: 500,
              color: BRAND.slate,
              letterSpacing: "0.5px",
            }}
          >
            {b.label}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Success Screen ───────────────────────────────────────────────────────────
function SuccessScreen({ name, property }: { name: string; property: (typeof PROPERTIES)[0] | undefined }) {
  const firstName = name.trim().split(" ")[0];

  return (
    <div className="flex flex-col items-center text-center space-y-6 py-4">
      {/* Animated checkmark */}
      <div
        style={{
          width: "90px",
          height: "90px",
          borderRadius: "50%",
          background: `linear-gradient(135deg, ${BRAND.gold} 0%, ${BRAND.goldDark} 100%)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: `0 0 50px rgba(201,168,76,0.5)`,
          animation: "pulse 2s infinite",
        }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke={BRAND.navy} strokeWidth={2.5} className="w-11 h-11">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <div>
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "3px",
            color: BRAND.gold,
            textTransform: "uppercase",
            marginBottom: "8px",
          }}
        >
          Inquiry Received
        </p>
        <h2
          style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "clamp(26px, 5vw, 38px)",
            fontWeight: 600,
            color: BRAND.white,
            lineHeight: 1.2,
            marginBottom: "8px",
          }}
        >
          Welcome, {firstName}.
        </h2>
        <p
          style={{
            fontFamily: "Cormorant Garamond, serif",
            fontSize: "18px",
            fontStyle: "italic",
            color: BRAND.champagne,
            opacity: 0.85,
          }}
        >
          Your inquiry has been securely received and<br />
          forwarded to our private client team.
        </p>
      </div>

      {property && (
        <div
          style={{
            background: "rgba(201,168,76,0.08)",
            border: `1px solid rgba(201,168,76,0.3)`,
            borderRadius: "12px",
            padding: "16px 24px",
            maxWidth: "340px",
          }}
        >
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "1.5px",
              color: BRAND.gold,
              textTransform: "uppercase",
              marginBottom: "6px",
            }}
          >
            Your Selected Property
          </p>
          <p
            style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "20px",
              fontWeight: 600,
              color: BRAND.white,
              marginBottom: "2px",
            }}
          >
            {property.name}
          </p>
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "12px",
              color: BRAND.slate,
            }}
          >
            {property.location}
          </p>
        </div>
      )}

      <div
        style={{
          background: "rgba(255,255,255,0.04)",
          borderRadius: "10px",
          padding: "14px 20px",
          maxWidth: "360px",
        }}
      >
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "13px",
            color: BRAND.slate,
            lineHeight: 1.7,
          }}
        >
          A dedicated Lujo Heights relationship manager will contact you within{" "}
          <span style={{ color: BRAND.goldLight, fontWeight: 600 }}>2 business hours</span>{" "}
          on the number and email provided. Please keep your lines accessible.
        </p>
      </div>

      <div className="flex items-center gap-2" style={{ color: BRAND.slate }}>
        <ShieldIcon />
        <span
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "11px",
          }}
        >
          Your data is encrypted and will never be sold or shared.
        </span>
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [step, setStep] = useState<"property" | "form" | "success">("property");
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "+234",
    propertyInterest: "",
  });
  const [errors, setErrors] = useState<FormErrors>({
    fullName: "",
    email: "",
    phone: "",
    propertyInterest: "",
  });
  const [touched, setTouched] = useState<TouchedFields>({
    fullName: false,
    email: false,
    phone: false,
    propertyInterest: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<string>("");
  const formRef = useRef<HTMLDivElement>(null);

  // Scroll to top on step change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  const handlePropertySelect = (id: string) => {
    setSelectedProperty(id);
    setFormData((prev) => ({ ...prev, propertyInterest: id }));
    const err = validateField("propertyInterest", id);
    setErrors((prev) => ({ ...prev, propertyInterest: err }));
  };

  const handleFieldChange = (name: FieldName, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const err = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
  };

  const handleBlur = (name: FieldName) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    const err = validateField(name, formData[name]);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };

  const proceedToForm = () => {
    if (!selectedProperty) {
      setTouched((prev) => ({ ...prev, propertyInterest: true }));
      setErrors((prev) => ({ ...prev, propertyInterest: "Please select a property of interest to proceed." }));
      return;
    }
    setStep("form");
  };

  const validateAll = (): boolean => {
    const newErrors: FormErrors = {
      fullName: validateField("fullName", formData.fullName),
      email: validateField("email", formData.email),
      phone: validateField("phone", formData.phone),
      propertyInterest: validateField("propertyInterest", formData.propertyInterest),
    };
    setErrors(newErrors);
    setTouched({ fullName: true, email: true, phone: true, propertyInterest: true });
    return Object.values(newErrors).every((e) => !e);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateAll()) return;
    setIsSubmitting(true);
    // Simulate secure API submission
    await new Promise((resolve) => setTimeout(resolve, 2200));
    setIsSubmitting(false);
    setStep("success");
  };

  const selectedProp = PROPERTIES.find((p) => p.id === selectedProperty);

  return (
    <div
      className="premium-shell"
      style={{
        minHeight: "100vh",
        background: BRAND.navy,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* ── Background Image Layer ── */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundImage: "url('./images/hero-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center top",
          opacity: 0.18,
          zIndex: 0,
        }}
      />
      {/* ── Gradient Overlay ── */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          background: `radial-gradient(ellipse at 50% 0%, ${BRAND.navyLight}60 0%, ${BRAND.navy} 70%)`,
          zIndex: 0,
        }}
      />
      {/* ── Gold accent lines ── */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background: `linear-gradient(90deg, transparent, ${BRAND.gold}, ${BRAND.goldLight}, ${BRAND.gold}, transparent)`,
          zIndex: 2,
        }}
      />

      {/* ── Main Content ── */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "680px",
          margin: "0 auto",
          padding: "clamp(18px, 3.5vw, 44px) clamp(16px, 4vw, 32px) 64px",
        }}
      >
        {/* ── Header ── */}
        <header className="text-center mb-8 premium-shell__content">
          {/* Logo */}
          <div className="flex justify-center mb-5">
            <img
              src="https://lujoheights.com/storage/2024/11/logo-2.png"
              alt="Lujo Heights Homes"
              style={{
                height: "48px",
                width: "auto",
                filter: "brightness(0) invert(1)",
                opacity: 0.95,
              }}
              onError={(e) => {
                // Fallback text logo if image fails
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          </div>

          {/* Divider with diamond */}
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="premium-underline" style={{ flex: 1, opacity: 0.85 }} />
            <PremiumDiamondIcon className="w-3 h-3" />
            <div className="premium-underline" style={{ flex: 1, opacity: 0.85 }} />
          </div>

          <div className="flex justify-center mb-4">
            <span className="premium-chip">
              <PremiumShieldIcon className="w-3.5 h-3.5" />
              Private Client Inquiry
            </span>
          </div>

          <h1
            style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(28px, 6vw, 48px)",
              fontWeight: 600,
              color: BRAND.white,
              lineHeight: 1.15,
              marginBottom: "10px",
            }}
          >
            Your Journey Into<br />
            <span style={{ color: BRAND.gold, fontStyle: "italic" }}>Premium Real Estate</span>
            <br />Begins Here.
          </h1>

          <p
            style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "clamp(15px, 2.5vw, 18px)",
              color: BRAND.champagne,
              opacity: 0.8,
              lineHeight: 1.6,
              maxWidth: "480px",
              margin: "0 auto",
            }}
          >
            Select your property of interest below and submit your details. Our private client
            team will reach you within 2 business hours.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-7">
            <div className="premium-stat text-left">
              <div className="premium-stat__label">Private Response</div>
              <div className="premium-stat__value">2 hrs</div>
              <div className="premium-stat__note">Discreet follow-up from our client desk.</div>
            </div>
            <div className="premium-stat text-left">
              <div className="premium-stat__label">Portfolio</div>
              <div className="premium-stat__value">5</div>
              <div className="premium-stat__note">Select inventory across land and residences.</div>
            </div>
            <div className="premium-stat text-left">
              <div className="premium-stat__label">Security</div>
              <div className="premium-stat__value">256-bit</div>
              <div className="premium-stat__note">Encrypted intake with no public listing.</div>
            </div>
          </div>
        </header>

        {/* ── Step Indicator ── */}
        {step !== "success" && (
          <div className="flex items-center justify-center gap-3 mb-8">
            {["property", "form"].map((s, i) => (
              <div key={s} className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <PremiumStepNumber active={step === s} completed={step === "form" && s === "property"}>
                    {i + 1}
                  </PremiumStepNumber>
                  <span
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "11px",
                      fontWeight: step === s ? 600 : 400,
                      color: step === s ? BRAND.goldLight : BRAND.slate,
                      letterSpacing: "0.5px",
                    }}
                  >
                    {s === "property" ? "Select Property" : "Your Details"}
                  </span>
                </div>
                {i === 0 && (
                  <div
                    style={{
                      width: "32px",
                      height: "1px",
                      background: step === "form" ? BRAND.gold : "rgba(255,255,255,0.15)",
                      transition: "all 0.3s",
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        )}

        {/* ── Step 1: Property Selection ── */}
        {step === "property" && (
          <div ref={formRef}>
            <div
              className="premium-panel premium-panel--lift"
              style={{
                padding: "clamp(20px, 4vw, 32px)",
              }}
            >
              <div className="mb-6">
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "2.5px",
                    color: BRAND.gold,
                    textTransform: "uppercase",
                    marginBottom: "6px",
                  }}
                >
                  Step 1 of 2
                </p>
                <h2
                  style={{
                    fontFamily: "Cormorant Garamond, serif",
                    fontSize: "clamp(22px, 4vw, 30px)",
                    fontWeight: 600,
                    color: BRAND.white,
                    lineHeight: 1.2,
                    marginBottom: "6px",
                  }}
                >
                  Select Your Property of Interest
                </h2>
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "13px",
                    color: BRAND.slate,
                    lineHeight: 1.5,
                  }}
                >
                  Choose the development that best matches your investment objectives. Click to expand details.
                </p>
              </div>

              <div className="space-y-3">
                {PROPERTIES.map((prop) => (
                  <PropertyCard
                    key={prop.id}
                    property={prop}
                    selected={selectedProperty === prop.id}
                    onSelect={() => handlePropertySelect(prop.id)}
                  />
                ))}
              </div>

              {touched.propertyInterest && errors.propertyInterest && (
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "12px",
                    color: BRAND.errorRed,
                    marginTop: "12px",
                    textAlign: "center",
                  }}
                >
                  <span className="inline-flex align-middle mr-1.5">
                    <PremiumWarningIcon className="w-4 h-4" />
                  </span>
                  {errors.propertyInterest}
                </p>
              )}

              <button
                onClick={proceedToForm}
                className="premium-action"
                style={{
                  marginTop: "24px",
                  width: "100%",
                  padding: "16px 32px",
                  background: selectedProperty
                    ? `linear-gradient(135deg, ${BRAND.gold} 0%, ${BRAND.goldDark} 100%)`
                    : "rgba(201,168,76,0.3)",
                  border: `1px solid ${selectedProperty ? BRAND.gold : "rgba(201,168,76,0.3)"}`,
                  borderRadius: "14px",
                  fontFamily: "Inter, sans-serif",
                  fontSize: "12px",
                  fontWeight: 800,
                  letterSpacing: "2.6px",
                  textTransform: "uppercase",
                  color: selectedProperty ? BRAND.navy : BRAND.slate,
                  cursor: selectedProperty ? "pointer" : "not-allowed",
                  transition: "all 0.3s ease",
                  boxShadow: selectedProperty ? `0 12px 32px rgba(201,168,76,0.34)` : "none",
                }}
              >
                Continue to Your Details
                <span className="inline-flex align-middle ml-2">
                  <PremiumArrowRight className="w-4 h-4" />
                </span>
              </button>
            </div>

            <TrustBadges />
          </div>
        )}

        {/* ── Step 2: Contact Details Form ── */}
        {step === "form" && (
          <div>
            <div
              className="premium-panel premium-panel--lift"
              style={{
                padding: "clamp(20px, 4vw, 32px)",
              }}
            >
              {/* Selected property recap */}
              {selectedProp && (
                <div
                  className="premium-panel premium-panel--soft"
                  style={{
                    padding: "12px 16px",
                    marginBottom: "24px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "12px",
                  }}
                >
                  <div className="flex items-center gap-2">
                    <PremiumPropertyIcon kind={selectedProp.icon} className="w-6 h-6" />
                    <div>
                      <p
                        style={{
                          fontFamily: "Cormorant Garamond, serif",
                          fontSize: "15px",
                          fontWeight: 600,
                          color: BRAND.goldLight,
                        }}
                      >
                        {selectedProp.name}
                      </p>
                      <p
                        style={{
                          fontFamily: "Inter, sans-serif",
                          fontSize: "11px",
                          color: BRAND.slate,
                        }}
                      >
                        {selectedProp.priceTag}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep("property")}
                    className="premium-action premium-action--ghost"
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "10px",
                      fontWeight: 600,
                      letterSpacing: "1px",
                      color: BRAND.gold,
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      textTransform: "uppercase",
                      textDecoration: "underline",
                      textUnderlineOffset: "3px",
                    }}
                  >
                    Change
                  </button>
                </div>
              )}

              <div className="mb-6">
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "2.5px",
                    color: BRAND.gold,
                    textTransform: "uppercase",
                    marginBottom: "6px",
                  }}
                >
                  Step 2 of 2
                </p>
                <h2
                  style={{
                    fontFamily: "Cormorant Garamond, serif",
                    fontSize: "clamp(22px, 4vw, 30px)",
                    fontWeight: 600,
                    color: BRAND.white,
                    lineHeight: 1.2,
                    marginBottom: "6px",
                  }}
                >
                  Your Contact Details
                </h2>
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "13px",
                    color: BRAND.slate,
                    lineHeight: 1.5,
                  }}
                >
                  All fields are required. Your information is encrypted and 
                  handled with the utmost discretion.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate>
                <div className="space-y-5">
                  {/* Full Name */}
                  <FormField
                    label="Full Name"
                    name="fullName"
                    value={formData.fullName}
                    placeholder="e.g. Chukwuemeka Okafor"
                    error={errors.fullName}
                    touched={touched.fullName}
                    onChange={(e) => handleFieldChange("fullName", e.target.value)}
                    onBlur={() => handleBlur("fullName")}
                    required
                    hint="Please enter your first and last name as it appears on your ID."
                  />

                  {/* Email */}
                  <FormField
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formData.email}
                    placeholder="e.g. chukwuemeka@company.com"
                    error={errors.email}
                    touched={touched.email}
                    onChange={(e) => handleFieldChange("email", e.target.value)}
                    onBlur={() => handleBlur("email")}
                    required
                    hint="A valid email address where our team can send your property brief."
                  />

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: "11px",
                        fontWeight: 600,
                        letterSpacing: "1.5px",
                        textTransform: "uppercase",
                        color:
                          touched.phone && errors.phone ? BRAND.errorRed : BRAND.gold,
                        display: "block",
                      }}
                    >
                      Phone Number <span style={{ color: BRAND.gold, marginLeft: "4px" }}>*</span>
                    </label>
                    <div className="relative">
                      <div
                        style={{
                          position: "absolute",
                          left: 0,
                          top: 0,
                          bottom: 0,
                          display: "flex",
                          alignItems: "center",
                          padding: "0 12px",
                          borderRight: `1px solid rgba(201,168,76,0.3)`,
                          gap: "6px",
                          zIndex: 1,
                          pointerEvents: "none",
                        }}
                      >
                        <PremiumFlagNigeria className="w-6 h-4" />
                        <span
                          style={{
                            fontFamily: "Inter, sans-serif",
                            fontSize: "13px",
                            color: BRAND.goldLight,
                            fontWeight: 500,
                          }}
                        >
                          +234
                        </span>
                      </div>
                      <input
                        type="tel"
                        value={formData.phone.startsWith("+234") ? formData.phone.slice(4) : formData.phone}
                        onChange={(e) => {
                          const raw = e.target.value.replace(/\D/g, "");
                          const full = "+234" + raw;
                          handleFieldChange("phone", full);
                        }}
                        onBlur={() => handleBlur("phone")}
                        placeholder="8012345678"
                        autoComplete="tel"
                        maxLength={11}
                        style={{
                          width: "100%",
                          background: "rgba(10,22,40,0.6)",
                          border: `1px solid ${
                            touched.phone && errors.phone
                              ? BRAND.errorRed
                              : touched.phone && !errors.phone && formData.phone.length > 4
                              ? BRAND.successGreen
                              : "rgba(201,168,76,0.25)"
                          }`,
                          borderRadius: "8px",
                          padding: "13px 44px 13px 96px",
                          fontFamily: "Inter, sans-serif",
                          fontSize: "14px",
                          color: BRAND.white,
                          outline: "none",
                          transition: "all 0.2s ease",
                          boxSizing: "border-box",
                          letterSpacing: "1px",
                        }}
                        onFocus={(e) => {
                          e.target.style.border = `1px solid ${BRAND.gold}`;
                          e.target.style.boxShadow = `0 0 0 3px rgba(201,168,76,0.15)`;
                        }}
                        onBlurCapture={(e) => {
                          e.target.style.boxShadow = "none";
                        }}
                      />
                      {/* Status icon */}
                      {touched.phone && (
                        <div
                          className="absolute right-3 top-1/2 -translate-y-1/2"
                          style={{
                            color: errors.phone ? BRAND.errorRed : BRAND.successGreen,
                          }}
                        >
                          {errors.phone ? (
                            <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                              <path
                                fillRule="evenodd"
                                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                                clipRule="evenodd"
                              />
                            </svg>
                          ) : (
                            <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                          )}
                        </div>
                      )}
                    </div>
                    {touched.phone && errors.phone && (
                      <p
                        style={{
                          fontFamily: "Inter, sans-serif",
                          fontSize: "11px",
                          color: BRAND.errorRed,
                          marginTop: "4px",
                        }}
                      >
                        <span className="inline-flex align-middle mr-1.5">
                          <PremiumWarningIcon className="w-4 h-4" />
                        </span>
                        {errors.phone}
                      </p>
                    )}
                    <p
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: "11px",
                        color: BRAND.slate,
                        marginTop: "4px",
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <span style={{ color: BRAND.gold }}><PremiumPhoneIcon /></span>
                      Nigerian number defaulted. Enter 10-digit local number (e.g. 8012345678).
                    </p>
                  </div>

                  {/* Consent */}
                  <div
                    className="premium-panel premium-panel--soft"
                    style={{
                      padding: "14px 16px",
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <div style={{ color: BRAND.gold, marginTop: "2px", flexShrink: 0 }}>
                        <ShieldIcon />
                      </div>
                      <p
                        style={{
                          fontFamily: "Inter, sans-serif",
                          fontSize: "11px",
                          color: BRAND.slate,
                          lineHeight: 1.7,
                        }}
                      >
                        By submitting this form, you consent to being contacted by a Lujo Heights
                        Homes representative via the phone number and email provided. Your data
                        is stored securely and will not be sold or shared with third parties.
                        View our{" "}
                        <a
                          href="https://lujoheights.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: BRAND.gold, textDecoration: "underline" }}
                        >
                          Privacy Policy
                        </a>
                        .
                      </p>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="premium-action"
                    style={{
                      width: "100%",
                      padding: "18px 32px",
                      background: isSubmitting
                        ? "rgba(201,168,76,0.5)"
                        : `linear-gradient(135deg, ${BRAND.gold} 0%, ${BRAND.goldDark} 100%)`,
                      border: `1px solid ${BRAND.gold}`,
                      borderRadius: "14px",
                      fontFamily: "Inter, sans-serif",
                      fontSize: "12px",
                      fontWeight: 800,
                      letterSpacing: "2.8px",
                      textTransform: "uppercase",
                      color: isSubmitting ? BRAND.navyMid : BRAND.navy,
                      cursor: isSubmitting ? "not-allowed" : "pointer",
                      transition: "all 0.3s ease",
                      boxShadow: isSubmitting ? "none" : `0 8px 32px rgba(201,168,76,0.4)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "10px",
                    }}
                  >
                    {isSubmitting ? (
                      <>
                        <svg
                          className="animate-spin"
                          style={{ width: "18px", height: "18px" }}
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <circle
                            cx="12"
                            cy="12"
                            r="10"
                            stroke={BRAND.navyMid}
                            strokeWidth="3"
                            strokeDasharray="30 70"
                          />
                        </svg>
                        Submitting Securely...
                      </>
                    ) : (
                      <>
                        <span>Submit Private Inquiry</span>
                        <svg viewBox="0 0 20 20" fill="currentColor" style={{ width: "16px", height: "16px" }}>
                          <path
                            fillRule="evenodd"
                            d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </>
                    )}
                  </button>

                  {/* Back button */}
                  <button
                    type="button"
                    onClick={() => setStep("property")}
                    className="premium-action premium-action--ghost"
                    style={{
                      width: "100%",
                      padding: "12px",
                      background: "transparent",
                      border: "1px solid rgba(201,168,76,0.2)",
                      borderRadius: "14px",
                      fontFamily: "Inter, sans-serif",
                      fontSize: "12px",
                      fontWeight: 500,
                      color: BRAND.slate,
                      cursor: "pointer",
                      letterSpacing: "0.5px",
                      transition: "all 0.2s ease",
                    }}
                  >
                    <span className="inline-flex align-middle mr-2">
                      <PremiumArrowLeft className="w-4 h-4" />
                    </span>
                    Back to Property Selection
                  </button>
                </div>
              </form>
            </div>

            <TrustBadges />
          </div>
        )}

        {/* ── Step 3: Success ── */}
        {step === "success" && (
          <div
            style={{
              background: "rgba(10,22,40,0.88)",
              backdropFilter: "blur(20px)",
              border: `1px solid rgba(201,168,76,0.25)`,
              borderRadius: "16px",
              padding: "clamp(24px, 5vw, 48px)",
              boxShadow: "0 25px 60px rgba(0,0,0,0.5)",
            }}
          >
            <SuccessScreen name={formData.fullName} property={selectedProp} />
          </div>
        )}

        {/* ── Footer ── */}
        <footer className="text-center mt-10 pb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div style={{ height: "1px", width: "60px", background: `rgba(201,168,76,0.3)` }} />
            <PremiumDiamondIcon className="w-3 h-3" />
            <div style={{ height: "1px", width: "60px", background: `rgba(201,168,76,0.3)` }} />
          </div>
          <p
            style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: "15px",
              fontStyle: "italic",
              color: BRAND.champagne,
              opacity: 0.6,
              marginBottom: "8px",
            }}
          >
            Redefining Luxury Living in Nigeria
          </p>
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "11px",
              color: BRAND.slate,
              opacity: 0.7,
            }}
          >
            © {new Date().getFullYear()} Lujo Heights Homes Limited · Port Harcourt, Nigeria ·{" "}
            <a
              href="https://lujoheights.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: BRAND.gold, textDecoration: "none" }}
            >
              lujoheights.com
            </a>
          </p>
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "10px",
              color: BRAND.slate,
              opacity: 0.5,
              marginTop: "4px",
            }}
          >
            <span className="inline-flex items-center gap-2">
              <PremiumPhoneIcon className="w-4 h-4" />
              +234 903 049 4453 &nbsp;|&nbsp; Mon–Sun 9AM–5PM WAT
            </span>
          </p>
        </footer>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 50px rgba(201,168,76,0.5); }
          50% { box-shadow: 0 0 80px rgba(201,168,76,0.8); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
        input::placeholder {
          color: rgba(140, 153, 171, 0.5) !important;
        }
        * { box-sizing: border-box; }
        body {
          margin: 0;
          padding: 0;
        }
        ::-webkit-scrollbar {
          width: 6px;
        }
        ::-webkit-scrollbar-track {
          background: #0A1628;
        }
        ::-webkit-scrollbar-thumb {
          background: #C9A84C;
          border-radius: 3px;
        }
      `}</style>
    </div>
  );
}
