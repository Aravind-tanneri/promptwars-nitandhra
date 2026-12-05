import { ArrowUpRight, Calendar, Clock, MapPin } from "lucide-react";
import { event } from "../data/event";
import { SectionHeading } from "../components/SectionHeading";

export function ProblemStatements() {
  const data = event.problemStatements;
  if (!data) {
    return null;
  }

  const items = data.items ?? [];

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
          <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
            <p className="max-w-2xl text-base leading-relaxed text-slate-700">
              {data.description}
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
        )}
      </div>
    </section>
  );
}
