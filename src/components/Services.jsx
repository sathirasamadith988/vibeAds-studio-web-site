import {
  Globe,
  Megaphone,
  PenTool,
  Clapperboard,
  Box,
  GraduationCap,
  Target,
  Layers,
  Rocket,
} from "lucide-react";

const SERVICES = [
  {
    title: "Web Development",
    description:
      "Custom, ultra-fast responsive websites, portfolios, and landing pages engineered for instant credibility and high conversion.",
    icon: Globe,
    tag: "Next.js & Modern Stack",
    accentBorder: "hover:border-red-400",
    accentGlow: "group-hover:shadow-[0_16px_40px_rgba(220,38,38,0.12)]",
    iconColor: "text-red-600",
    badgeBg: "bg-red-50 text-red-700 border-red-200",
  },
  {
    title: "Social Media Marketing",
    description:
      "Strategic Facebook & TikTok post categories spanning Engagement, Leads, Direct Sales, and viral short-form Reels.",
    icon: Megaphone,
    tag: "FB & TikTok Growth",
    accentBorder: "hover:border-rose-400",
    accentGlow: "group-hover:shadow-[0_16px_40px_rgba(225,29,72,0.12)]",
    iconColor: "text-rose-600",
    badgeBg: "bg-rose-50 text-rose-700 border-rose-200",
  },
  {
    title: "Brand Identity & Design",
    description:
      "Minimalist logos, vector typography, cohesive brand systems, and crisp print-ready business cards that stand out.",
    icon: PenTool,
    tag: "Logos & Brand Kits",
    accentBorder: "hover:border-red-400",
    accentGlow: "group-hover:shadow-[0_16px_40px_rgba(220,38,38,0.12)]",
    iconColor: "text-red-700",
    badgeBg: "bg-red-50 text-red-700 border-red-200",
  },
  {
    title: "Commercial Video Production",
    description:
      "Short-form promotional reels, kinetic typography, and high-converting video ads crafted to stop thumbs in 1.5 seconds.",
    icon: Clapperboard,
    tag: "Reels & Video Ads",
    accentBorder: "hover:border-rose-400",
    accentGlow: "group-hover:shadow-[0_16px_40px_rgba(225,29,72,0.12)]",
    iconColor: "text-red-600",
    badgeBg: "bg-rose-50 text-rose-700 border-rose-200",
  },
  {
    title: "3D Animation & Visuals",
    description:
      "Futuristic product renders, cinema-grade lighting, and 3D motion graphics that elevate launches to global standards.",
    icon: Box,
    tag: "3D Renders & Motion",
    accentBorder: "hover:border-red-400",
    accentGlow: "group-hover:shadow-[0_16px_40px_rgba(220,38,38,0.12)]",
    iconColor: "text-rose-600",
    badgeBg: "bg-red-50 text-red-700 border-red-200",
  },
  {
    title: "Education & Institute Branding",
    description:
      "High-converting class flyers, intake promotional campaigns, and student engagement visuals built for tuition masters & institutes.",
    icon: GraduationCap,
    tag: "EduTech & Academies",
    accentBorder: "hover:border-rose-400",
    accentGlow: "group-hover:shadow-[0_16px_40px_rgba(220,38,38,0.12)]",
    iconColor: "text-red-700",
    badgeBg: "bg-rose-50 text-rose-700 border-rose-200",
  },
];

const VALUE_PILLARS = [
  {
    title: "Conversion-First Strategy",
    description:
      "Built to sell, not just look pretty. Every pixel, hook, and headline is engineered around real buyer psychology and measurable ROI.",
    icon: Target,
    color: "text-red-600",
    ring: "border-red-200 bg-red-50",
  },
  {
    title: "Accessible & Scalable Pricing",
    description:
      "Tailored for growing SMEs, tuition institutes, and ambitious startups—start lean and scale seamlessly as your brand grows.",
    icon: Layers,
    color: "text-rose-600",
    ring: "border-rose-200 bg-rose-50",
  },
  {
    title: "End-to-End Execution",
    description:
      "From ad scriptwriting, 3D visuals, and brand identity to full web deployment—zero handoff friction, one unified studio.",
    icon: Rocket,
    color: "text-red-700",
    ring: "border-red-200 bg-red-50",
  },
];

export default function Services() {
  return (
    <>
      {/* Core Services Grid */}
      <section id="services" className="relative bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full border border-red-200 bg-red-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-red-600">
              Full-Stack Creative Studio
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-jakarta)] text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Services Built to{" "}
              <span className="text-gradient-brand">Command Attention</span>
            </h2>
            <p className="mt-4 text-base text-slate-600">
              Everything your business needs to look iconic online and convert
              viewers into paying customers across Sri Lanka and global markets.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  className={`group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 ${service.accentBorder} ${service.accentGlow}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-red-100 bg-red-50/70 transition-transform duration-300 group-hover:scale-110">
                        <Icon className={`h-6 w-6 ${service.iconColor}`} />
                      </div>
                      <span
                        className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${service.badgeBg}`}
                      >
                        {service.tag}
                      </span>
                    </div>

                    <h3 className="mt-6 font-[family-name:var(--font-jakarta)] text-xl font-bold text-slate-950">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <a
                      href="#contact"
                      className="inline-flex items-center text-xs font-semibold tracking-wide text-slate-700 transition-colors group-hover:text-red-600"
                    >
                      Request this service →
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose VibeAds Studio (Value Proposition Strip) */}
      <section
        id="why-us"
        className="relative border-y border-slate-200 bg-slate-50/90 py-16 sm:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-red-500/5 via-transparent to-rose-500/5"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-red-600">
                Why Choose VibeAds Studio
              </span>
              <h2 className="mt-2 font-[family-name:var(--font-jakarta)] text-2xl sm:text-3xl font-extrabold text-slate-950">
                Strategy, Speed &amp; Studio-Grade Craft
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-600">
              We bridge the gap between high-end creative agencies and
              growth-focused SMEs—delivering enterprise quality without agency
              bloat.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {VALUE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors duration-300 hover:border-red-300"
                >
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${pillar.ring}`}
                  >
                    <Icon className={`h-5 w-5 ${pillar.color}`} />
                  </div>
                  <h3 className="mt-4 font-[family-name:var(--font-jakarta)] text-lg font-bold text-slate-950">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
