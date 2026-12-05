"use client";

import { Check, Sparkles, ArrowRight } from "lucide-react";

const PACKAGES = [
  {
    name: "Starter Vibe",
    audience: "For SMEs & Educators",
    priceLabel: "LKR 35,000+",
    priceSub: "~$120 USD • Launch-Ready Kit",
    description:
      "Essential branding and scroll-stopping social creatives to look credible fast without stretching your budget.",
    features: [
      "Logo touchup & modern brand color guide",
      "Social media post pack (Engagement & Direct Sales)",
      "High-converting class or promo flyer designs",
      "Print-ready business card layout",
      "Fast 5-day studio turnaround",
    ],
    ctaLabel: "Choose Starter Vibe",
    popular: false,
  },
  {
    name: "Growth Engine",
    audience: "Most Popular • Scaling Brands",
    priceLabel: "LKR 85,000+",
    priceSub: "~$290 USD • Monthly / Bundle",
    description:
      "Full-funnel social growth paired with short-form video ads and a blazing-fast landing page built to convert.",
    features: [
      "Full social media management (Facebook & TikTok)",
      "Promotional Reel / TikTok video ad production",
      "Custom high-speed conversion landing page",
      "Lead-gen & WhatsApp funnel integration",
      "Bi-weekly performance & ROAS insights",
    ],
    ctaLabel: "Launch Growth Engine",
    popular: true,
  },
  {
    name: "Global Enterprise",
    audience: "Full-Stack & 3D Commercials",
    priceLabel: "Custom Quote",
    priceSub: "Tailored Scope • Sri Lanka & Global",
    description:
      "Bespoke digital flagship platforms, 3D product animation suites, and multi-channel global acquisition campaigns.",
    features: [
      "Custom full-stack Next.js web application",
      "Photorealistic 3D product animations & motion graphics",
      "Multi-channel paid ad strategy & creative testing",
      "Complete brand identity & pitch visual suite",
      "Dedicated creative producer & priority SLA",
    ],
    ctaLabel: "Request Enterprise Scope",
    popular: false,
  },
];

export default function Pricing({ onSelectPackage }) {
  const handleChoose = (packageName) => {
    if (typeof onSelectPackage === "function") {
      onSelectPackage(packageName);
    }
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="packages"
      className="relative border-t border-slate-200 bg-slate-50/80 py-20 sm:py-24"
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500/8 blur-[140px] sm:h-96 sm:w-96"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-red-200 bg-red-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-red-600">
            Transparent Packages
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-jakarta)] text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Packages Tailored for{" "}
            <span className="text-gradient-brand">Every Growth Stage</span>
          </h2>
          <p className="mt-4 text-base text-slate-600">
            Select a tier below to pre-fill your project brief—zero hidden fees,
            flexible local &amp; international billing.
          </p>
        </div>

        <div className="mt-14 grid gap-7 lg:grid-cols-3 lg:items-stretch">
          {PACKAGES.map((tier) => (
            <div
              key={tier.name}
              className={`relative flex flex-col justify-between rounded-3xl p-[2px] transition-transform duration-300 hover:-translate-y-1.5 ${
                tier.popular
                  ? "bg-gradient-to-b from-red-600 via-rose-500 to-red-700 shadow-[0_20px_50px_rgba(220,38,38,0.18)]"
                  : "bg-slate-200/90 shadow-sm"
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-red-600 to-rose-600 px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-lg">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Most Popular</span>
                </div>
              )}

              <div className="flex h-full flex-col justify-between rounded-[22px] bg-white p-7 sm:p-8">
                <div>
                  <p
                    className={`text-xs font-bold uppercase tracking-wider ${
                      tier.popular ? "text-red-600" : "text-slate-500"
                    }`}
                  >
                    {tier.audience}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-jakarta)] text-2xl font-extrabold text-slate-950">
                    {tier.name}
                  </h3>

                  <div className="mt-5 border-b border-slate-100 pb-5">
                    <div className="font-[family-name:var(--font-jakarta)] text-3xl font-extrabold text-slate-950">
                      {tier.priceLabel}
                    </div>
                    <div className="mt-1 text-xs font-medium text-slate-500">
                      {tier.priceSub}
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-slate-600">
                    {tier.description}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm">
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            tier.popular
                              ? "bg-red-100 text-red-600"
                              : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-slate-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleChoose(tier.name)}
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 cursor-pointer ${
                    tier.popular
                      ? "bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-[0_10px_25px_rgba(220,38,38,0.3)] hover:shadow-[0_14px_32px_rgba(220,38,38,0.45)] hover:scale-[1.02]"
                      : "border border-slate-300 bg-slate-50 text-slate-900 hover:border-red-500 hover:bg-red-50 hover:text-red-700"
                  }`}
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
