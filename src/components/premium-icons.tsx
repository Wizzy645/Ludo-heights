import type { ReactNode } from "react";
import { BRAND } from "../lib/realEstate";

export function PremiumLocationIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 21s5.5-5.1 5.5-10a5.5 5.5 0 10-11 0c0 4.9 5.5 10 5.5 10Z"
        stroke={BRAND.goldLight}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="11" r="1.9" fill={BRAND.gold} />
    </svg>
  );
}

export function PremiumCheckIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke={BRAND.goldLight} strokeWidth="1.6" />
      <path d="M8.2 12.2L10.7 14.7L15.9 9.5" stroke={BRAND.goldLight} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PremiumWarningIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 4.4L21 19H3L12 4.4Z" stroke={BRAND.goldLight} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M12 9v4.2" stroke={BRAND.goldLight} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="12" cy="16.6" r="1" fill={BRAND.goldLight} />
    </svg>
  );
}

export function PremiumShieldIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3.5l7 2.9v5.3c0 4.8-3 8.8-7 10.4-4-1.6-7-5.6-7-10.4V6.4l7-2.9Z"
        stroke={BRAND.goldLight}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M9.4 12.1l1.7 1.7 3.6-4.1" stroke={BRAND.goldLight} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PremiumPhoneIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M7.2 3.8h2.1c.4 0 .8.3.9.7l.9 3.5c.1.4 0 .9-.3 1.2L9.4 11c.8 1.9 2.3 3.4 4.2 4.2l1.8-1.4c.3-.2.8-.4 1.2-.3l3.5.9c.4.1.7.5.7.9v2.1C20.8 20 19.8 21 18.6 21 10.8 21 4.1 14.3 4.1 6.5 4.1 5.3 5.1 4.3 6.3 4.3Z"
        stroke={BRAND.goldLight}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PremiumNoSpamIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke={BRAND.goldLight} strokeWidth="1.4" />
      <path d="M8.4 15.6l7.2-7.2" stroke={BRAND.goldLight} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M7.6 10.3c1.1-1.2 2.6-1.8 4.4-1.8 1.9 0 3.4.6 4.4 1.8" stroke={BRAND.goldLight} strokeWidth="1.2" strokeLinecap="round" />
      <path d="M7.6 13.7c1.1 1.2 2.6 1.8 4.4 1.8 1.9 0 3.4-.6 4.4-1.8" stroke={BRAND.goldLight} strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function PremiumDocumentIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M7 3.8h6l4 4V20.2H7Z" stroke={BRAND.goldLight} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M13 3.8V8h4" stroke={BRAND.goldLight} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M9.2 12.3h5.6M9.2 15h5.6" stroke={BRAND.goldLight} strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

export function PremiumBoltIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M13.4 3.5L6.6 13h4.5L10.3 20.5 17.4 10.3h-4.7l.7-6.8Z" fill={BRAND.goldLight} fillOpacity="0.24" />
      <path d="M13.4 3.5L6.6 13h4.5L10.3 20.5 17.4 10.3h-4.7l.7-6.8Z" stroke={BRAND.goldLight} strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

export function PremiumDiamondIcon({ className = "w-3 h-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M12 4.5L19.5 12L12 19.5L4.5 12L12 4.5Z" fill={BRAND.goldLight} fillOpacity="0.16" stroke={BRAND.goldLight} strokeWidth="1.2" />
      <path d="M12 7.8L16.2 12L12 16.2L7.8 12L12 7.8Z" fill={BRAND.gold} fillOpacity="0.85" />
    </svg>
  );
}

export function PremiumPropertyIcon({ kind, className = "w-7 h-7" }: { kind: string; className?: string }) {
  switch (kind) {
    case "land":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 16.5c2.8-3.9 6-6 10-6 2.3 0 4.3.7 6 2" stroke={BRAND.goldLight} strokeWidth="1.4" strokeLinecap="round" />
          <path d="M6 18c1.3-2.5 3.2-4.5 5.7-6" stroke={BRAND.goldLight} strokeWidth="1.3" strokeLinecap="round" opacity="0.9" />
          <path d="M4.8 18.5h14.4" stroke={BRAND.goldLight} strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />
          <path d="M15.4 9.6l1.1-2.4 1.1 2.4 2.5.3-1.8 1.7.4 2.5-2.2-1.1-2.2 1.1.4-2.5-1.8-1.7 2.5-.3Z" fill={BRAND.gold} fillOpacity="0.85" />
        </svg>
      );
    case "build":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4 20V8.5l6-3.2V20" stroke={BRAND.goldLight} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M14 20V5.5l6 3V20" stroke={BRAND.goldLight} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M10 20v-5h4v5" stroke={BRAND.gold} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M6.2 11.2h1.6M6.2 14h1.6M16.2 9h1.6M16.2 11.8h1.6" stroke={BRAND.goldLight} strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case "residence":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M5 19V9.5L12 5l7 4.5V19" stroke={BRAND.goldLight} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M9 19v-4h6v4" stroke={BRAND.goldLight} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M10 10.5h1.2M12.8 10.5H14M10 13h1.2M12.8 13H14" stroke={BRAND.gold} strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case "penthouse":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M4.5 13.5 12 4.8l7.5 8.7" stroke={BRAND.goldLight} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6.5 13.2V20h11v-6.8" stroke={BRAND.goldLight} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M10 20v-5h4v5" stroke={BRAND.gold} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M8.5 8.8l3.5-3.8 3.5 3.8" stroke={BRAND.gold} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "private":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3.5l7 3v4.3c0 4.8-2.9 8.4-7 10.2-4.1-1.8-7-5.4-7-10.2V6.5l7-3Z" stroke={BRAND.goldLight} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M9.4 12l1.8 1.8 3.8-4.3" stroke={BRAND.goldLight} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return <PremiumDiamondIcon className={className} />;
  }
}

export function PremiumTrustIcon({ kind, className = "w-4 h-4" }: { kind: string; className?: string }) {
  switch (kind) {
    case "shield":
      return <PremiumShieldIcon className={className} />;
    case "no-spam":
      return <PremiumNoSpamIcon className={className} />;
    case "document":
      return <PremiumDocumentIcon className={className} />;
    case "bolt":
      return <PremiumBoltIcon className={className} />;
    default:
      return <PremiumDiamondIcon className={className} />;
  }
}

export function PremiumFlagNigeria({ className = "w-6 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
      <rect x="1" y="1" width="22" height="14" rx="2.5" fill="#FFFFFF" stroke={BRAND.goldLight} strokeWidth="1" />
      <rect x="1.75" y="1.75" width="6.83" height="12.5" rx="1.8" fill="#1B8F5A" />
      <rect x="15.42" y="1.75" width="6.83" height="12.5" rx="1.8" fill="#1B8F5A" />
    </svg>
  );
}

export function PremiumArrowRight({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M5 12h11" stroke={BRAND.goldLight} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 6.5L18 12L12 17.5" stroke={BRAND.goldLight} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PremiumArrowLeft({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M19 12H8" stroke={BRAND.goldLight} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 6.5L6 12L12 17.5" stroke={BRAND.goldLight} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PremiumStepNumber({
  active,
  completed,
  children,
}: {
  active?: boolean;
  completed?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      style={{
        width: "28px",
        height: "28px",
        borderRadius: "50%",
        background: active ? BRAND.gold : completed ? BRAND.successGreen : "rgba(255,255,255,0.1)",
        border: active ? `2px solid ${BRAND.goldLight}` : "2px solid rgba(255,255,255,0.1)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "all 0.3s",
        color: BRAND.navy,
        fontSize: "12px",
        fontWeight: 700,
        fontFamily: "Inter, sans-serif",
      }}
    >
      {completed ? <PremiumCheckIcon className="w-3.5 h-3.5" /> : children}
    </div>
  );
}
