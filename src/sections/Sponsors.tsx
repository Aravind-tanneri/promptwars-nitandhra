import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { event, type SponsorItem } from "../data/event";
import { SectionHeading } from "../components/SectionHeading";

function getDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function SponsorCard({
  sponsor,
  featured = false,
}: {
  sponsor: SponsorItem;
  featured?: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const showLogo = Boolean(sponsor.logoUrl) && !imgFailed;
  const domain = getDomain(sponsor.url);
  const ycBadge = sponsor.highlights?.find((item) =>
    item.toLowerCase().includes("yc")
  );
  const otherHighlights =
    sponsor.highlights?.filter((item) => !item.toLowerCase().includes("yc")) ??
    [];

  return (
    <div className="group relative">
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-2xl bg-slate-200/80 transition-all duration-200 group-hover:translate-x-2 group-hover:translate-y-2 group-hover:bg-blue-200/70"
      />
      <a
        href={sponsor.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`relative z-10 flex h-full flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs transition-all duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-1 group-hover:border-blue-300 group-hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
          featured ? "p-7 sm:p-8" : "p-6"
        }`}
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[#4285F4] transition-transform duration-300 group-hover:scale-x-100"
        />

        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {sponsor.tier ? (
              <span className="inline-flex w-fit items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-700">
                {sponsor.tier}
              </span>
            ) : (
              <span />
            )}

            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 transition-colors group-hover:text-blue-600">
              <span>{domain}</span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            {showLogo ? (
              <img
                src={sponsor.logoUrl}
                alt={`${sponsor.name} logo`}
                onError={() => setImgFailed(true)}
                className="h-6 w-auto max-w-[200px] object-contain object-left sm:h-8 sm:max-w-[240px]"
              />
            ) : (
              <span
                className={`font-bold tracking-tight text-slate-900 ${
                  featured ? "text-2xl sm:text-3xl" : "text-xl"
                }`}
              >
                {sponsor.name}
              </span>
            )}

            {ycBadge ? (
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-950">
                <span
                  aria-hidden="true"
                  className="inline-flex h-4 w-4 items-center justify-center rounded-xs bg-[#FF6600] font-mono text-[10px] font-bold leading-none text-white"
                >
                  Y
                </span>
                <span>{ycBadge}</span>
              </span>
            ) : null}
          </div>

          {sponsor.description ? (
            <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {sponsor.description}
            </p>
          ) : null}

          {otherHighlights.length > 0 ? (
            <ul className="mt-1 flex flex-col gap-2.5 border-t border-slate-100 pt-4 text-sm text-slate-700 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
              {otherHighlights.map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-blue-600"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </a>
    </div>
  );
}

export function Sponsors() {
  const sponsors = event.sponsors;
  if (!sponsors || sponsors.length === 0) {
    return null;
  }

  const isSingle = sponsors.length === 1;

  return (
    <section
      id="sponsors"
      className="border-b border-slate-200 bg-slate-50/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Sponsors"
          title="Supported By"
          description="Organizations helping make Prompt Wars possible."
        />

        <div
          className={`mt-10 grid gap-6 ${
            isSingle
              ? "max-w-3xl grid-cols-1"
              : "sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {sponsors.map((sponsor) => (
            <SponsorCard
              key={sponsor.name}
              sponsor={sponsor}
              featured={isSingle}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
