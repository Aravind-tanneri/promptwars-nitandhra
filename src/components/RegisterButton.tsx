import { ArrowUpRight } from "lucide-react";
import { event } from "../data/event";

interface RegisterButtonProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeClasses: Record<NonNullable<RegisterButtonProps["size"]>, string> = {
  sm: "min-h-[38px] px-4 py-1.5 text-sm",
  md: "min-h-[42px] px-5 py-2 text-sm",
  lg: "min-h-[44px] px-5 py-2.5 text-sm sm:px-6 sm:text-base",
};

export function RegisterButton({
  size = "md",
  className = "",
}: RegisterButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

  if (!event.registrationUrl) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        className={`${baseClasses} ${sizeClasses[size]} cursor-not-allowed border border-slate-300/80 bg-white/80 text-slate-600 backdrop-blur-md ${className}`}
      >
        {event.register.pendingLabel}
      </button>
    );
  }

  return (
    <a
      href={event.registrationUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseClasses} ${sizeClasses[size]} bg-blue-600 text-white shadow-sm hover:bg-blue-700 ${className}`}
    >
      <span>{event.register.buttonLabel}</span>
      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
    </a>
  );
}
