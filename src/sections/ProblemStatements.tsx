import { Clock } from "lucide-react";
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
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-6 sm:p-8">
            <p className="max-w-2xl text-base leading-relaxed text-slate-700">
              {data.description}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
