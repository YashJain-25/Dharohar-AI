import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import RestorationLab from "./components/RestorationLab";
import AncientBot from "./components/AncientBot";
import {
  Landmark,
  Shield,
  Zap,
  Globe,
  ArrowUpRight,
} from "lucide-react";

interface HeritageSite {
  name: string;
  location: string;
  era: string;
  imageUrl: string;
}

const indianHeritageSites: HeritageSite[] = [
  {
    name: "Vittala Temple",
    location: "Hampi, Karnataka",
    era: "Vijayanagara Empire",
    imageUrl:
      "https://images.unsplash.com/photo-1625505826533-5c80aca7d157?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Konark Sun Temple",
    location: "Konark, Odisha",
    era: "Eastern Ganga Dynasty",
    imageUrl:
      "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Meenakshi Temple",
    location: "Madurai, Tamil Nadu",
    era: "Pandya Dynasty",
    imageUrl:
      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=1200&auto=format&fit=crop",
  },
];

const features = [
  {
    icon: Landmark,
    title: "Ancient Restoration",
    description:
      "Reconstruct crumbling temples, forts, and monuments using AI-assisted historical reconstruction.",
  },
  {
    icon: Shield,
    title: "Digital Preservation",
    description:
      "Preserve disappearing artifacts, architecture, and memories inside a secure digital heritage vault.",
  },
  {
    icon: Zap,
    title: "Real-time Analysis",
    description:
      "Identify architectural styles, materials, regions, and historical eras from a single photograph.",
  },
];

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0f1115] text-slate-100 selection:bg-amber-500/30 selection:text-amber-200">
      <Navbar
        user={null}
        onAuthClick={() => {}}
        onLogout={() => {}}
      />

      <main id="main-content">
        {/* Hero */}
        <Hero />

        {/* Restoration Lab */}
        <section
          id="restoration"
          aria-labelledby="restoration-heading"
          className="relative"
        >
          <RestorationLab />
        </section>

        {/* Features */}
        <section
          id="features"
          aria-labelledby="features-heading"
          className="relative overflow-hidden border-y border-white/[0.04] bg-white/[0.02] px-6 py-24"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto mb-16 max-w-2xl text-center">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-amber-500">
                What Dharohar does
              </p>

              <h2
                id="features-heading"
                className="serif text-3xl font-bold text-white sm:text-4xl"
              >
                Technology in service of memory.
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
                We combine artificial intelligence with historical context
                to help preserve the visual memory of India's heritage.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <article
                    key={feature.title}
                    className="group rounded-3xl border border-white/[0.07] bg-white/[0.025] p-8 transition-all duration-500 hover:-translate-y-1 hover:border-amber-500/20 hover:bg-white/[0.045]"
                  >
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-500/10 bg-amber-500/10 transition-colors group-hover:bg-amber-500/15">
                      <Icon
                        className="h-6 w-6 text-amber-500"
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="serif text-2xl font-bold text-white">
                      {feature.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-slate-400">
                      {feature.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Heritage Showcase */}
        <section
          id="showcase"
          aria-labelledby="showcase-heading"
          className="relative overflow-hidden bg-[#08090c] px-6 py-28"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-amber-500">
                  Digital Heritage Archive
                </p>

                <h2
                  id="showcase-heading"
                  className="serif text-4xl font-bold text-white sm:text-5xl"
                >
                  Indian Heritage
                  <span className="block text-amber-500">
                    Showcase
                  </span>
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
                  Explore architectural wonders that continue to tell the
                  story of civilizations, artists, engineers, and communities
                  across the Indian subcontinent.
                </p>
              </div>

              <button
                type="button"
                className="group inline-flex w-fit items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-slate-300 transition-all hover:border-amber-500/30 hover:text-amber-400"
              >
                Explore archive
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {indianHeritageSites.map((site) => (
                <article
                  key={site.name}
                  className="group relative aspect-[3/4] overflow-hidden rounded-3xl border border-white/[0.07] bg-slate-900"
                >
                  <img
                    src={site.imageUrl}
                    alt={`${site.name}, ${site.location}`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />

                  {/* Always-visible gradient for mobile/readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                  {/* Desktop hover layer */}
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <div className="translate-y-2 transition-transform duration-500 group-hover:translate-y-0">
                      <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.25em] text-amber-500">
                        {site.era}
                      </p>

                      <h3 className="serif text-2xl font-bold text-white">
                        {site.name}
                      </h3>

                      <p className="mt-1 text-sm text-slate-300">
                        {site.location}
                      </p>

                      <div className="mt-4 h-px w-0 bg-amber-500/60 transition-all duration-500 group-hover:w-full" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* AI Heritage Assistant */}
      <AncientBot />

      {/* Footer */}
      <footer className="border-t border-white/[0.06] bg-[#0f1115] px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10">
                  <Landmark
                    className="h-5 w-5 text-amber-500"
                    aria-hidden="true"
                  />
                </div>

                <span className="serif text-2xl font-bold text-amber-500">
                  Dharohar AI
                </span>
              </div>

              <p className="mt-5 max-w-md text-sm leading-7 text-slate-500">
                Restoring fragments of the past with artificial intelligence,
                one memory at a time.
              </p>
            </div>

            {/* Project */}
            <div>
              <h3 className="mb-5 text-sm font-semibold text-white">
                Project
              </h3>

              <ul className="space-y-3 text-sm text-slate-500">
                <li>
                  <a
                    href="#restoration"
                    className="transition-colors hover:text-amber-500"
                  >
                    Restoration Lab
                  </a>
                </li>

                <li>
                  <a
                    href="#features"
                    className="transition-colors hover:text-amber-500"
                  >
                    Technology
                  </a>
                </li>

                <li>
                  <a
                    href="#showcase"
                    className="transition-colors hover:text-amber-500"
                  >
                    Heritage Archive
                  </a>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="mb-5 text-sm font-semibold text-white">
                Dharohar
              </h3>

              <ul className="space-y-3 text-sm text-slate-500">
                <li>
                  <a
                    href="#"
                    className="transition-colors hover:text-amber-500"
                  >
                    Our Mission
                  </a>
                </li>

                <li>
                  <a
                    href="#"
                    className="transition-colors hover:text-amber-500"
                  >
                    Documentation
                  </a>
                </li>

                <li>
                  <a
                    href="#"
                    className="transition-colors hover:text-amber-500"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom footer */}
          <div className="mt-14 flex flex-col items-center justify-between gap-6 border-t border-white/[0.06] pt-8 text-xs text-slate-600 md:flex-row">
            <p>
              © {new Date().getFullYear()} Dharohar AI. All rights reserved.
            </p>

            <div className="flex items-center gap-4">
              <span>Restoring history through intelligence.</span>

              <button
                type="button"
                aria-label="Change language"
                className="rounded-full border border-white/10 p-2.5 transition-colors hover:border-amber-500/30 hover:bg-amber-500/10"
              >
                <Globe
                  className="h-4 w-4 text-slate-500 hover:text-amber-500"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          <p className="mt-5 text-center text-[10px] uppercase tracking-[0.2em] text-slate-700">
            Created for the World Heritage AI Hackathon
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
