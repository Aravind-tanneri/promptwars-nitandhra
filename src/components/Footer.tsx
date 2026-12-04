import { Mail } from "lucide-react";
import { event } from "../data/event";
import { GdgLogo } from "./GdgLogo";

export function Footer() {
  const email = event.contact?.email?.trim();
  const socials = event.contact?.socials?.filter((s) => s.url.trim()) ?? [];
  const hasContactInfo = Boolean(email) || socials.length > 0;

  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <div className="flex items-center gap-2">
            <GdgLogo className="h-4 w-6" />
            <p className="text-gdg-gradient font-display text-sm font-bold">
              {event.name}
            </p>
          </div>
          <p className="mt-1 text-xs text-slate-600">
            Organized by {event.organizer}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-sm text-slate-600">
          {event.sponsors?.[0] ? (
            <a
              href={event.sponsors[0].url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <span>Prize Sponsor:</span>
              <img
                src="/Wordmark-Dark.svg"
                alt={event.sponsors[0].name}
                className="h-3.5 w-auto object-contain"
              />
            </a>
          ) : null}
          {hasContactInfo ? (
            <>
              {email ? (
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{email}</span>
                </a>
              ) : null}
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
                >
                  {social.label}
                </a>
              ))}
            </>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
