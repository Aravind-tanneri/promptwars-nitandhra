import { event } from "../data/event";
import { SectionHeading } from "../components/SectionHeading";

export function Format() {
  const format = event.format;
  if (!format) {
    return null;
  }

  const hasContent =
    Boolean(format.participationMode?.trim()) ||
    format.rounds.length > 0 ||
    format.rules.length > 0;

  if (!hasContent) {
    return null;
  }

  return (
    <section id="format" className="border-b border-slate-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Format"
          title="Competition Structure & Rules"
          description={format.participationMode}
        />

        {format.rounds.length > 0 ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {format.rounds.map((round, index) => (
              <div
                key={round.title}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-6"
              >
                <p className="font-mono text-xs font-semibold text-blue-600">
                  Round {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">
                  {round.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {round.description}
                </p>
              </div>
            ))}
          </div>
        ) : null}

        {format.rules.length > 0 ? (
          <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50/60 p-6">
            <h3 className="text-base font-semibold text-slate-900">Rules</h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-700">
              {format.rules.map((rule) => (
                <li key={rule} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600"
                    aria-hidden="true"
                  />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
