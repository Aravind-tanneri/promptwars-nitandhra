import { event } from "../data/event";
import { SectionHeading } from "../components/SectionHeading";

export function Schedule() {
  const schedule = event.schedule;
  if (!schedule || schedule.length === 0) {
    return null;
  }

  return (
    <section id="schedule" className="border-b border-slate-200 bg-slate-50/70 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading eyebrow="Schedule" title="Event Timeline" />

        <ol className="mt-10 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white shadow-2xs">
          {schedule.map((item) => (
            <li
              key={`${item.time}-${item.title}`}
              className="flex flex-col gap-2 p-5 sm:flex-row sm:items-baseline sm:gap-8 sm:p-6"
            >
              <span className="w-32 shrink-0 font-mono text-sm font-semibold text-blue-600">
                {item.time}
              </span>
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  {item.title}
                </h3>
                {item.description ? (
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
