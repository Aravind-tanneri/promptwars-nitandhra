import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { Footer } from "./components/Footer";
import { Navbar, type NavItem } from "./components/Navbar";
import { event } from "./data/event";
import { About } from "./sections/About";
import { FAQ } from "./sections/FAQ";
import { Format } from "./sections/Format";
import { Hero } from "./sections/Hero";
import { Prizes } from "./sections/Prizes";
import { ProblemStatements } from "./sections/ProblemStatements";
import { Register } from "./sections/Register";
import { Schedule } from "./sections/Schedule";
import { Sponsors } from "./sections/Sponsors";

function getNavItems(): NavItem[] {
  const items: NavItem[] = [];

  if (event.about) {
    items.push({ id: "about", label: "About" });
  }
  if (event.problemStatements) {
    items.push({ id: "problems", label: "Problems" });
  }
  if (
    event.format &&
    (event.format.participationMode?.trim() ||
      event.format.rounds.length > 0 ||
      event.format.rules.length > 0)
  ) {
    items.push({ id: "format", label: "Format" });
  }
  if (event.prizes && event.prizes.tiers.length > 0) {
    items.push({ id: "prizes", label: "Prizes" });
  }
  if (event.schedule && event.schedule.length > 0) {
    items.push({ id: "schedule", label: "Schedule" });
  }
  if (event.sponsors && event.sponsors.length > 0) {
    items.push({ id: "sponsors", label: "Sponsors" });
  }
  if (event.faqs && event.faqs.length > 0) {
    items.push({ id: "faq", label: "FAQ" });
  }

  return items;
}

export function App() {
  const navItems = getNavItems();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 360);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-white text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <Navbar items={navItems} />

      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <ProblemStatements />
        <Format />
        <Prizes />
        <Schedule />
        <Sponsors />
        <FAQ />
        <Register />
      </main>

      <Footer />

      {showBackToTop ? (
        <a
          href="#top"
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md transition-colors hover:bg-slate-50 hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </a>
      ) : null}
    </div>
  );
}

export default App;
