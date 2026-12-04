import { useState } from "react";
import {
  ArrowUpRight,
  Award,
  Building2,
  CheckCircle2,
  Cpu,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Zap,
} from "lucide-react";
import {
  DISCIPLINES,
  HARDWARE_ECOSYSTEM,
} from "./data/personalData";
import { useLivePortfolio } from "./data/useLivePortfolio";
import { LiveScadaDiagram } from "./components/LiveScadaDiagram";
import { ProtectionSimulator } from "./components/ProtectionSimulator";

export default function App() {
  const {
    profile: PROFILE,
    portraitUrl,
    metrics: METRICS,
    builds: BUILDS,
    milestones: CAREER_TIMELINE,
    credentials: CREDENTIALS,
  } = useLivePortfolio();
  const [selectedSlug, setSelectedSlug] = useState(BUILDS[0]?.slug ?? "");
  const activeBuild = BUILDS.find((b) => b.slug === selectedSlug) ?? BUILDS[0];

  return (
    <div className="min-h-screen bg-[#05070A] text-slate-100">
      {/* Slim Telemetry Header */}
      <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-[#05070A]/95 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5">
            <div className="h-7 w-7 rounded bg-emerald-500 text-slate-950 flex items-center justify-center">
              <Zap className="h-4 w-4 fill-current" />
            </div>
            <div className="leading-none">
              <span className="font-display text-sm font-bold text-white block">
                {PROFILE.fullName}
              </span>
              <span className="font-mono text-[9.5px] text-emerald-400">
                SOLAR · INVERTER · ELECTRICAL
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 font-mono text-[11px] uppercase tracking-wider text-slate-400">
            <a href="#builds" className="hover:text-white transition">
              Builds
            </a>
            <a href="#protection" className="hover:text-white transition">
              Protection
            </a>
            <a href="#disciplines" className="hover:text-white transition">
              Disciplines
            </a>
            <a href="#career" className="hover:text-white transition">
              Career
            </a>
            <a href="#contact" className="hover:text-white transition">
              Contact
            </a>
          </nav>

          <a
            href={PROFILE.companyUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 font-mono text-[11px] text-emerald-300 hover:bg-emerald-500 hover:text-slate-950 transition"
          >
            Company
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      {/* Hero with Live SCADA Power-Flow Console */}
      <section id="top" className="border-b border-slate-800/90 py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10.5px] uppercase tracking-wider text-emerald-400 mb-5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {PROFILE.location} · Principal Engineer
              </div>

              <h1 className="text-4xl sm:text-5xl font-bold text-white leading-[1.06] mb-4">
                {PROFILE.fullName}
              </h1>
              <p className="font-mono text-sm text-amber-400 mb-5">{PROFILE.title}</p>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-7">
                {PROFILE.bio}
              </p>

              <div className="flex flex-wrap gap-3 mb-8">
                <a
                  href="#builds"
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition"
                >
                  Inspect Builds
                </a>
                <a
                  href={PROFILE.companyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:border-emerald-500/60 transition"
                >
                  {PROFILE.companyName}
                  <ArrowUpRight className="h-4 w-4 text-emerald-400" />
                </a>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-6 border-t border-slate-800">
                {METRICS.map((m) => (
                  <div key={m.label}>
                    <p className="font-mono text-xl font-bold text-white">{m.value}</p>
                    <p className="text-xs text-slate-400">{m.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <LiveScadaDiagram />
            </div>
          </div>
        </div>
      </section>

      {/* Commissioned Build Telemetry Dossiers */}
      <section id="builds" className="border-b border-slate-800/90 py-16 bg-[#080B10]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-emerald-400 mb-1.5">
                Commissioned Plants
              </p>
              <h2 className="text-3xl font-bold text-white">
                Engineering build telemetry &amp; field logs
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {BUILDS.map((b, idx) => (
                <button
                  key={b.slug}
                  type="button"
                  onClick={() => setSelectedSlug(b.slug)}
                  className={`rounded-lg px-3 py-1.5 font-mono text-xs transition cursor-pointer ${
                    selectedSlug === b.slug
                      ? "bg-emerald-500 text-slate-950 font-semibold"
                      : "border border-slate-800 bg-[#0A0E14] text-slate-300 hover:border-slate-600"
                  }`}
                >
                  0{idx + 1} · {b.inverterSpec}
                </button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 rounded-2xl border border-slate-800 bg-[#0A0E14] overflow-hidden">
            <div className="lg:col-span-6 bg-slate-950 relative min-h-[280px]">
              <img
                src={activeBuild.image}
                alt={activeBuild.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute top-3 left-3 rounded bg-black/85 border border-slate-700 px-2.5 py-1 font-mono text-[10px] uppercase text-emerald-400">
                {activeBuild.category} · {activeBuild.location} · {activeBuild.year}
              </div>
            </div>

            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs text-amber-400 mb-1">{activeBuild.role}</p>
                <h3 className="text-2xl font-bold text-white mb-4">{activeBuild.title}</h3>

                <div className="grid grid-cols-2 gap-2.5 mb-5 font-mono text-xs">
                  <div className="rounded-lg border border-slate-800 bg-[#05070A] p-3">
                    <span className="block text-[10px] text-slate-500">INVERTER</span>
                    <span className="text-white font-semibold">{activeBuild.inverterSpec}</span>
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-[#05070A] p-3">
                    <span className="block text-[10px] text-slate-500">STORAGE</span>
                    <span className="text-white font-semibold">{activeBuild.storageSpec}</span>
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-[#05070A] p-3">
                    <span className="block text-[10px] text-slate-500">SOLAR / SCOPE</span>
                    <span className="text-white font-semibold">{activeBuild.solarSpec}</span>
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-[#05070A] p-3">
                    <span className="block text-[10px] text-slate-500">OUTCOME</span>
                    <span className="text-emerald-400 font-semibold">
                      {activeBuild.outcomeMetric}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 text-sm text-slate-300 leading-relaxed mb-5">
                  <p>
                    <strong className="text-white">Constraints:</strong>{" "}
                    {activeBuild.constraints}
                  </p>
                  <p>
                    <strong className="text-white">Engineering decisions:</strong>{" "}
                    {activeBuild.engineeringDecisions}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 grid sm:grid-cols-2 gap-3 text-xs text-slate-300">
                {activeBuild.commissioningChecks.map((check) => (
                  <div key={check} className="flex items-start gap-2">
                    <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{check}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Electrical Protection Simulator */}
      <section id="protection" className="border-b border-slate-800/90 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ProtectionSimulator />
        </div>
      </section>

      {/* Technical Disciplines Bento */}
      <section id="disciplines" className="border-b border-slate-800/90 py-16 bg-[#080B10]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400 mb-1.5">
            Engineering Stack
          </p>
          <h2 className="text-3xl font-bold text-white mb-10">Core technical disciplines</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {DISCIPLINES.map((d) => (
              <div
                key={d.id}
                className="rounded-xl border border-slate-800 bg-[#0A0E14] p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-[10px] text-amber-400">{d.standardsTag}</span>
                  <h3 className="text-base font-bold text-white mt-2 mb-2">{d.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">{d.summary}</p>
                </div>
                <ul className="space-y-1.5 pt-3 border-t border-slate-800 text-[11px] text-slate-300">
                  {d.focusPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career & Credentials */}
      <section id="career" className="border-b border-slate-800/90 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400 mb-1.5">
              Field Track Record
            </p>
            <h2 className="text-3xl font-bold text-white mb-4">Experience &amp; background</h2>
            <p className="text-sm text-slate-400 leading-relaxed mb-8">{PROFILE.extendedBio}</p>
            <div className="space-y-6 border-l border-slate-800 pl-6">
              {CAREER_TIMELINE.map((c) => (
                <div key={c.period} className="relative">
                  <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-4 ring-[#05070A]" />
                  <p className="font-mono text-xs text-emerald-400">{c.period}</p>
                  <h3 className="text-base font-bold text-white mt-1">{c.role}</h3>
                  <p className="font-mono text-[11px] text-slate-400 mb-1.5">{c.organization}</p>
                  <p className="text-sm text-slate-300">{c.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            {portraitUrl ? (
              <div className="rounded-xl overflow-hidden border border-slate-800 bg-[#0A0E14]">
                <img
                  src={portraitUrl}
                  alt={PROFILE.fullName}
                  className="w-full aspect-[4/5] object-cover"
                />
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-700 bg-[#0A0E14] p-5 flex items-center gap-4">
                <div className="h-12 w-12 rounded-lg border border-emerald-500/30 bg-emerald-500/10 flex items-center justify-center font-display font-bold text-emerald-400 shrink-0">
                  EA
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase text-emerald-400">Portrait Slot</p>
                  <p className="text-sm font-semibold text-white">{PROFILE.fullName}</p>
                  <p className="text-xs text-slate-400">
                    Upload your headshot in the Admin Studio to display it here.
                  </p>
                </div>
              </div>
            )}

            <div className="rounded-xl border border-slate-800 bg-[#0A0E14] p-5">
              <div className="flex items-center gap-2 font-mono text-xs uppercase text-amber-400 mb-3">
                <Award className="h-4 w-4" />
                Credentials &amp; Standards
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                {CREDENTIALS.map((c) => (
                  <li key={c} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0A0E14] p-5">
              <div className="flex items-center gap-2 font-mono text-xs uppercase text-amber-400 mb-3">
                <Cpu className="h-4 w-4" />
                Hardware Ecosystem
              </div>
              <div className="flex flex-wrap gap-2">
                {HARDWARE_ECOSYSTEM.map((h) => (
                  <span
                    key={h}
                    className="rounded border border-slate-800 bg-[#05070A] px-2.5 py-1 font-mono text-[10.5px] text-slate-300"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact + Company Handoff */}
      <section id="contact" className="py-16 bg-[#080B10]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#0A0E14] p-7">
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400 mb-2">
              Direct Contact
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              Connect with {PROFILE.name}
            </h2>
            <p className="text-sm text-slate-400 mb-6">
              For technical advisory, engineering partnerships, and speaking inquiries.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-xs font-mono font-semibold text-slate-950 hover:bg-emerald-400 transition"
              >
                <Mail className="h-4 w-4" />
                {PROFILE.email}
              </a>
              <a
                href={`https://wa.me/${PROFILE.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-mono text-slate-200 hover:border-emerald-500/60 transition"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                WhatsApp
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-mono text-slate-200 hover:border-slate-500 transition"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-7 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase text-emerald-400 mb-2">
                <Building2 className="h-4 w-4" />
                Installations &amp; Quotes
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{PROFILE.companyName}</h3>
              <p className="text-sm text-slate-300 mb-5">
                Commercial installations, site audits, and formal proposals run through my
                company website.
              </p>
            </div>
            <a
              href={PROFILE.companyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-500/50 bg-[#05070A] px-4 py-2.5 font-mono text-xs font-semibold text-emerald-300 hover:bg-emerald-500 hover:text-slate-950 transition"
            >
              Visit {PROFILE.companyName}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800/90 py-6 font-mono text-[11px] text-slate-500">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <span>
            © {new Date().getFullYear()} {PROFILE.fullName}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-emerald-400" />
            {PROFILE.location}
          </span>
        </div>
      </footer>
    </div>
  );
}
