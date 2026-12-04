import { useState } from "react";
import { event } from "../data/event";

export function About() {
  const about = event.about;
  const pillars = about?.pillars ?? [];
  const [selectedPillarId, setSelectedPillarId] = useState(
    pillars[0]?.id ?? ""
  );

  if (!about) {
    return null;
  }

  const activePillar =
    pillars.find((pillar) => pillar.id === selectedPillarId) ?? pillars[0];

  const headingParts = about.heading.split(event.name);

  return (
    <section
      id="about"
      className="border-b border-slate-200 bg-slate-50/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-gdg-gradient inline-block font-mono text-xs font-semibold uppercase tracking-widest">
            About
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {headingParts.length > 1 ? (
              <>
                {headingParts[0]}
                <span className="text-gdg-gradient">{event.name}</span>
                {headingParts.slice(1).join(event.name)}
              </>
            ) : (
              about.heading
            )}
          </h2>
          {about.lead ? (
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {about.lead}
            </p>
          ) : null}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {about.paragraphs.map((paragraph, index) => (
            <div key={index} className="group relative">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-xl bg-slate-200/80 transition-all duration-200 group-hover:translate-x-2 group-hover:translate-y-2 group-hover:bg-[#FBBC04]/30"
              />
              <p className="relative z-10 h-full rounded-xl border border-slate-200 bg-white p-6 text-base leading-relaxed text-slate-700 shadow-2xs transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-1 group-hover:border-amber-300">
                {paragraph}
              </p>
            </div>
          ))}
        </div>

        {pillars.length > 0 && activePillar ? (
          <div className="group relative mt-8">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-2xl bg-[#FBBC04]/35 shadow-[0_12px_32px_-12px_rgba(251,188,4,0.4)] transition-all duration-200 group-hover:translate-x-2 group-hover:translate-y-2"
            />
            <div className="relative z-10 overflow-hidden rounded-2xl border border-amber-300/80 bg-white p-5 shadow-2xs sm:p-6">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-[#FBBC04]"
              />
              <div
                role="tablist"
                aria-label="Core competition skills"
                className="flex flex-wrap gap-2 border-b border-slate-200 pb-4"
              >
                {pillars.map((pillar) => {
                  const isSelected = pillar.id === activePillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      role="tab"
                      id={`tab-${pillar.id}`}
                      aria-selected={isSelected}
                      aria-controls={`panel-${pillar.id}`}
                      onClick={() => setSelectedPillarId(pillar.id)}
                      className={`min-h-[40px] rounded-full px-4 py-2 text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 ${
                        isSelected
                          ? "bg-gradient-to-r from-[#FBBC04] to-amber-500 text-slate-950 shadow-sm shadow-amber-400/30"
                          : "border border-slate-200 bg-white text-slate-700 hover:border-amber-300 hover:bg-amber-50/60 hover:text-slate-900"
                      }`}
                    >
                      {pillar.label}
                    </button>
                  );
                })}
              </div>

              <div
                role="tabpanel"
                id={`panel-${activePillar.id}`}
                aria-labelledby={`tab-${activePillar.id}`}
                className="pt-5"
              >
                <h3 className="text-lg font-semibold text-slate-900">
                  {activePillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {activePillar.description}
                </p>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
