import { ArrowUpRight, Calendar, Clock, MapPin, Star } from "lucide-react";
import { event } from "../data/event";
import { SectionHeading } from "../components/SectionHeading";

const HIGHLIGHT_RULES: { pattern: string; className: string }[] = [
  {
    pattern: "build-your-own-x",
    className:
      "rounded bg-blue-50 px-1.5 py-0.5 font-mono text-[0.9em] font-semibold text-blue-800",
  },
  {
    pattern: "500K+ stars on GitHub",
    className:
      "rounded bg-amber-200/80 px-1.5 py-0.5 font-semibold text-slate-950",
  },
  {
    pattern: "CodeCrafters'",
    className: "font-semibold text-slate-950",
  },
  {
    pattern: "15 December, 5:00 PM onwards at MMM022",
    className:
      "font-semibold text-slate-950 underline decoration-[#FBBC04] decoration-2 underline-offset-4",
  },
];

function renderHighlightedText(text: string) {
  const regex = new RegExp(
    `(${HIGHLIGHT_RULES.map((r) =>
      r.pattern.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    ).join("|")})`,
    "g"
  );

  return text.split(regex).map((part, index) => {
    const rule = HIGHLIGHT_RULES.find((r) => r.pattern === part);
    if (!rule) return part;
    return (
      <span key={`${part}-${index}`} className={rule.className}>
        {part}
      </span>
    );
  });
}

export function ProblemStatements() {
  const data = event.problemStatements;
  if (!data) {
    return null;
  }

  const items = data.items ?? [];
  const steps = data.steps ?? [];

  return (
    <section
      id="problems"
      className="border-b border-slate-200 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Challenges"
            title={data.heading}
          />
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-amber-800">
            <Clock className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
            <span>{data.statusLabel}</span>
          </span>
        </div>

        {items.length > 0 ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-6"
              >
                <h3 className="text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-8 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
              <p className="max-w-3xl text-base leading-relaxed text-slate-700 sm:text-lg">
                {renderHighlightedText(data.description)}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {data.repoUrl ? (
                  <a
                    href={data.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    <span>{data.repoLabel ?? "Explore Repository"}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                ) : null}

                {data.repoHighlight ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1.5 text-xs font-semibold text-amber-900">
                    <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" aria-hidden="true" />
                    <span>{data.repoHighlight}</span>
                  </span>
                ) : null}

                {event.meta?.date ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700">
                    <Calendar className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                    <span>{event.meta.date}</span>
                  </span>
                ) : null}

                {event.meta?.time ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700">
                    <Clock className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                    <span>{event.meta.time}</span>
                  </span>
                ) : null}

                {event.meta?.venue ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700">
                    <MapPin className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                    <span>{event.meta.venue}</span>
                  </span>
                ) : null}
              </div>
            </div>

            {steps.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-3">
                {steps.map((step) => (
                  <div key={step.step} className="group relative">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-xl bg-slate-200/80 transition-all duration-200 group-hover:translate-x-2 group-hover:translate-y-2 group-hover:bg-[#FBBC04]/35"
                    />
                    <div className="relative z-10 flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white p-6 shadow-2xs transition-all duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-1 group-hover:border-amber-300 group-hover:shadow-md">
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-[#FBBC04] transition-transform duration-300 group-hover:scale-x-100"
                      />
                      <p className="font-mono text-xs font-semibold text-blue-600 transition-colors group-hover:text-amber-700">
                        Step {step.step}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold text-slate-900">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}
