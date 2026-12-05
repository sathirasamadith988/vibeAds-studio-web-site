import { ArrowRight, Play, TrendingUp, Zap, BadgeDollarSign } from "lucide-react";

const TRUST_METRICS = [
  {
    icon: TrendingUp,
    label: "50+ Brands Scaled",
    accent: "text-red-600",
  },
  {
    icon: Zap,
    label: "3x Average Engagement",
    accent: "text-rose-600",
  },
  {
    icon: BadgeDollarSign,
    label: "Budget-Friendly SME Packages",
    accent: "text-red-700",
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white bg-grid-pattern pt-20 pb-24 sm:pt-28 sm:pb-32 lg:pt-32 lg:pb-36">
      {/* Ambient Soft Red Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 h-96 w-96 -translate-x-1/2 rounded-full bg-red-500/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-1/6 h-96 w-96 rounded-full bg-rose-500/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-red-600/8 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge Pill */}
        <div className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-5 py-2 text-sm sm:text-base font-semibold text-red-700 shadow-sm">
          <span>🚀 Sri Lanka &amp; Global Digital Agency</span>
        </div>

        {/* Main Headline */}
        <h1 className="mt-8 font-[family-name:var(--font-jakarta)] text-[clamp(2.25rem,11vw,3rem)] font-extrabold tracking-tight text-slate-950 sm:text-7xl md:text-8xl lg:text-[6.25rem] xl:text-[7.25rem] leading-[1.03]">
          <span className="animate-word-toggle inline-block">
            Designing for a
          </span>{" "}
          <span className="text-gradient-brand animate-neon-toggle inline-block">
            Digital World
          </span>
        </h1>

        {/* Subheadline */}
        <p className="mt-8 max-w-4xl mx-auto text-lg sm:text-xl md:text-2xl leading-relaxed text-slate-600">
          We craft high-speed websites, scroll-stopping Facebook &amp; TikTok ad
          campaigns, distinct brand identities, and 3D commercial visuals that
          turn attention into revenue.
        </p>

        {/* Dual CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="btn-hand-swipe group relative overflow-hidden inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full px-8 py-4 text-base sm:text-lg font-semibold text-white shadow-[0_10px_28px_rgba(220,38,38,0.3)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_14px_34px_rgba(220,38,38,0.42)]"
          >
            <span
              aria-hidden="true"
              className="btn-shade-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2"
            />
            <span className="relative z-10">Start Your Glow-Up</span>
            <ArrowRight className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </a>

          <a
            href="#work"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full border border-slate-300 bg-white px-8 py-4 text-base sm:text-lg font-semibold text-slate-900 shadow-sm transition-all duration-300 hover:border-red-500 hover:bg-red-50/50 hover:text-red-700"
          >
            <Play className="h-5 w-5 text-red-600" />
            <span>Explore Our Work</span>
          </a>
        </div>

        {/* Trust Metrics Bar */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 border-t border-slate-200 pt-8">
          {TRUST_METRICS.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.label}
                className="flex items-center gap-2.5 text-sm sm:text-base font-semibold text-slate-700"
              >
                <Icon className={`h-5 w-5 ${metric.accent}`} />
                <span>{metric.label}</span>
                {idx < TRUST_METRICS.length - 1 && (
                  <span className="hidden sm:inline text-slate-300 ml-5">
                    •
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
