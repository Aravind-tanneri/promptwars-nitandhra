interface GdgLogoProps {
  className?: string;
}

export function GdgLogo({ className = "h-5 w-7" }: GdgLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Left bracket (<): Red top arm, Blue bottom arm overlapping */}
      <line
        x1="20"
        y1="7"
        x2="9"
        y2="16"
        stroke="#EA4335"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <line
        x1="9"
        y1="16"
        x2="20"
        y2="25"
        stroke="#4285F4"
        strokeWidth="6.5"
        strokeLinecap="round"
      />

      {/* Right bracket (>): Yellow bottom arm, Green top arm overlapping */}
      <line
        x1="28"
        y1="25"
        x2="39"
        y2="16"
        stroke="#FBBC04"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <line
        x1="28"
        y1="7"
        x2="39"
        y2="16"
        stroke="#34A853"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
