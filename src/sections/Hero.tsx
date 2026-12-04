import { useState } from "react";
import { Calendar, Check, Clock, MapPin, Share2 } from "lucide-react";
import { event } from "../data/event";
import { GdgLogo } from "../components/GdgLogo";
import { RegisterButton } from "../components/RegisterButton";

export function Hero() {
  const [copied, setCopied] = useState(false);

  const metaItems = [
    { icon: Calendar, label: event.meta?.date },
    { icon: Clock, label: event.meta?.time },
    { icon: MapPin, label: event.meta?.venue },
  ].filter((item): item is { icon: typeof Calendar; label: string } =>
    Boolean(item.label?.trim())
  );

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200 bg-white"
    >
      {event.heroImage ? (
        <>
          <img
            src={event.heroImage.src}
            alt={event.heroImage.alt}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/55 sm:bg-gradient-to-r sm:from-black/65 sm:via-black/40 sm:to-black/15"
            aria-hidden="true"
          />
        </>
      ) : null}

      <div className="relative mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white/90 px-3.5 py-1.5 shadow-2xs backdrop-blur-xs">
              <GdgLogo className="h-4 w-6" />
              <span className="text-xs font-semibold tracking-wide text-slate-800">
                {event.organizer}
              </span>
            </div>

            {event.sponsors?.[0] ? (
              <a
                href={event.sponsors[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/45 px-3.5 py-1.5 text-xs font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-black/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Prizes by</span>
                <img
                  src="/Lockup-Horizontal-White.svg"
                  alt={event.sponsors[0].name}
                  className="h-3.5 w-auto object-contain"
                />
              </a>
            ) : null}
          </div>

          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            <span className="text-hero-gradient">{event.name}</span>
          </h1>
          <p className="mt-5 text-base font-bold leading-relaxed text-gray-200 drop-shadow-[0_1px_6px_rgba(15,23,42,0.55)] sm:text-xl">
            {event.description}
          </p>

          {metaItems.length > 0 ? (
            <dl className="mt-7 flex flex-wrap gap-2.5">
              {metaItems.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/90 px-3 py-1.5 text-sm text-slate-800 backdrop-blur-xs"
                >
                  <Icon className="h-4 w-4 text-blue-600" aria-hidden="true" />
                  <dd>{label}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          <div className="mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3">
            <RegisterButton size="lg" />
            {event.prizes ? (
              <a
                href="#prizes"
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:px-6 sm:text-base"
              >
                View Prizes
              </a>
            ) : null}
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/70 bg-white/85 px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-xs backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  <span className="text-emerald-700">Link copied</span>
                </>
              ) : (
                <>
                  <Share2 className="h-4 w-4 text-slate-600" aria-hidden="true" />
                  <span>Share</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
