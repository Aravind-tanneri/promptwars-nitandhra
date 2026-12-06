import { useState } from "react";
import { Award, Check, Info, Trophy, User, Users } from "lucide-react";
import { event } from "../data/event";
import { SectionHeading } from "../components/SectionHeading";

export function Prizes() {
  const prizes = event.prizes;
  const [viewMode, setViewMode] = useState<"individual" | "team">("individual");

  if (!prizes || prizes.tiers.length === 0) {
    return null;
  }

  return (
    <section id="prizes" className="border-b border-slate-200 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Prizes"
            title="Awards for Top Performers"
            description="Sponsored memberships awarded to the top three placements."
          />

          <div
            className="inline-flex w-full rounded-lg border border-slate-200 bg-slate-100 p-1 sm:w-auto"
            role="group"
            aria-label="Prize view mode"
          >
            <button
              type="button"
              aria-pressed={viewMode === "individual"}
              onClick={() => setViewMode("individual")}
              className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:flex-initial ${
                viewMode === "individual"
                  ? "bg-white text-slate-900 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <User className="h-4 w-4" aria-hidden="true" />
              <span>Individual</span>
            </button>
            <button
              type="button"
              aria-pressed={viewMode === "team"}
              onClick={() => setViewMode("team")}
              className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:flex-initial ${
                viewMode === "team"
                  ? "bg-white text-slate-900 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Users className="h-4 w-4" aria-hidden="true" />
              <span>Team</span>
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {prizes.tiers.map((tier, index) => {
            const isFirst = index === 0;
            const displayedReward =
              viewMode === "team" && tier.teamReward
                ? tier.teamReward
                : tier.reward;

            return (
              <div key={tier.place} className="group relative">
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-xl transition-all duration-200 group-hover:translate-x-2 group-hover:translate-y-2 ${
                    isFirst
                      ? "bg-[#FBBC04]/45 shadow-[0_12px_32px_-8px_rgba(251,188,4,0.45)]"
                      : "bg-slate-200/80 group-hover:bg-[#FBBC04]/30"
                  }`}
                />
                <div
                  className={`relative z-10 flex h-full flex-col justify-between overflow-hidden rounded-xl border bg-white p-6 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-1 ${
                    isFirst
                      ? "border-amber-400 shadow-sm"
                      : "border-slate-200 shadow-2xs group-hover:border-amber-300"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1 origin-left bg-[#FBBC04] transition-transform duration-300 ${
                      isFirst ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`font-mono text-xs font-semibold uppercase tracking-wider transition-colors ${
                          isFirst
                            ? "text-amber-700"
                            : "text-slate-500 group-hover:text-amber-700"
                        }`}
                      >
                        {tier.place}
                      </span>
                      {isFirst ? (
                        <Trophy
                          className="h-5 w-5 text-amber-500 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"
                          aria-hidden="true"
                        />
                      ) : (
                        <Award
                          className="h-5 w-5 text-slate-400 transition-all duration-200 group-hover:scale-110 group-hover:-rotate-6 group-hover:text-amber-500"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-slate-900 transition-colors group-hover:text-slate-950">
                      {displayedReward}
                    </h3>
                    {tier.detail ? (
                      <p
                        className={`mt-3 inline-flex w-fit items-center rounded-full border px-3 py-1 text-xs font-semibold ${
                          isFirst
                            ? "border-amber-200 bg-amber-50 text-amber-900"
                            : "border-slate-200 bg-slate-50 text-slate-700"
                        }`}
                      >
                        {tier.detail}
                      </p>
                    ) : null}
                  </div>
                  <img
                    src="/Black.svg"
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-2 -right-2 h-16 w-auto opacity-[0.05] transition-opacity duration-200 group-hover:opacity-[0.09]"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {prizes.membershipPerks && prizes.membershipPerks.items.length > 0 ? (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-7">
            <div className="flex flex-col gap-1 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="text-base font-semibold text-slate-900 sm:text-lg">
                {prizes.membershipPerks.heading.includes(
                  "CodeCrafters Membership"
                ) ? (
                  <>
                    {
                      prizes.membershipPerks.heading.split(
                        "CodeCrafters Membership"
                      )[0]
                    }
                    <span className="text-gdg-gradient">
                      CodeCrafters Membership
                    </span>
                    {prizes.membershipPerks.heading
                      .split("CodeCrafters Membership")
                      .slice(1)
                      .join("CodeCrafters Membership")}
                  </>
                ) : (
                  prizes.membershipPerks.heading
                )}
              </h3>
              {prizes.membershipPerks.subtitle ? (
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-slate-500">
                  {prizes.membershipPerks.subtitle}
                </span>
              ) : null}
            </div>
            <ul className="mt-5 grid gap-x-6 gap-y-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {prizes.membershipPerks.items.map((perk) => (
                <li
                  key={perk}
                  className="inline-flex items-center gap-2.5 text-sm font-medium text-slate-700"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"
                  >
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {prizes.note ? (
            <p className="inline-flex items-center gap-2 text-sm text-slate-600">
              <Info className="h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
              <span>{prizes.note}</span>
            </p>
          ) : (
            <span />
          )}

          {event.sponsors?.[0]?.logoUrl ? (
            <a
              href={event.sponsors[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2.5 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <span>Sponsored by</span>
              <img
                src={event.sponsors[0].logoUrl}
                alt={`${event.sponsors[0].name} logo`}
                className="h-4 w-auto object-contain"
              />
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
