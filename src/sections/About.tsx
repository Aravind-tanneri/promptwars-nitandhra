import { useState } from "react";
import { event } from "../data/event";
import { SectionHeading } from "../components/SectionHeading";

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

  return (
    <section id="about" className="border-b border-slate-200 bg-slate-50/70 py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="About"
          title={about.heading}
          description={about.lead}
        />

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {about.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="rounded-xl border border-slate-200 bg-white p-6 text-base leading-relaxed text-slate-700 shadow-2xs"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {pillars.length > 0 && activePillar ? (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs sm:p-6">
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
                    className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                      isSelected
                        ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-sm shadow-blue-500/25"
                        : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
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
        ) : null}
      </div>
    </section>
  );
}
