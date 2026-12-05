"use client";

import { useState } from "react";
import { ArrowUpRight, Sparkles, TrendingUp, Gauge, Play, Box, Globe } from "lucide-react";

const CATEGORIES = ["All", "Websites", "Social Ads", "Video & 3D"];

const PROJECTS = [
  {
    id: "ceylon-brew-web",
    title: "Ceylon Luxe Tea — Global Storefront",
    category: "Websites",
    clientType: "Export Brand • Sri Lanka & UK",
    resultBadge: "0.8s Load Time",
    resultSecondary: "99 Performance",
    description:
      "Ultra-fast Next.js e-commerce storefront with interactive flavor explorer and seamless international checkout.",
    accent: "from-red-600 to-rose-500",
    badgeClass: "border-red-200 bg-red-50 text-red-700",
    icon: Gauge,
    previewType: "web",
  },
  {
    id: "apex-academy-ads",
    title: "Apex Science Academy — Intake Surge",
    category: "Social Ads",
    clientType: "Educational Institute • Colombo",
    resultBadge: "+240% FB Reach",
    resultSecondary: "1,400+ Leads",
    description:
      "Full-funnel Facebook & TikTok ad campaign pairing high-contrast class flyers with student testimonial reels.",
    accent: "from-rose-600 to-red-700",
    badgeClass: "border-rose-200 bg-rose-50 text-rose-700",
    icon: TrendingUp,
    previewType: "social",
  },
  {
    id: "volt-audio-3d",
    title: "VoltAudio Pro — 3D Product Launch",
    category: "Video & 3D",
    clientType: "Consumer Electronics • Global",
    resultBadge: "4.2M Reel Views",
    resultSecondary: "3.9x ROAS",
    description:
      "Photorealistic 3D exploded product animation, studio crimson lighting, and 15-second TikTok launch commercial.",
    accent: "from-red-600 to-red-800",
    badgeClass: "border-red-200 bg-red-50 text-red-700",
    icon: Box,
    previewType: "3d",
  },
  {
    id: "novapay-fintech",
    title: "NovaPay SME — SaaS Landing Engine",
    category: "Websites",
    clientType: "FinTech Startup • Singapore",
    resultBadge: "+185% Demo Signups",
    resultSecondary: "0.9s FCP",
    description:
      "High-contrast SaaS marketing site with interactive pricing calculator and frictionless lead capture.",
    accent: "from-red-500 to-rose-600",
    badgeClass: "border-red-200 bg-red-50 text-red-700",
    icon: Globe,
    previewType: "web-alt",
  },
  {
    id: "urban-threads-social",
    title: "Kandy Urban Threads — Direct Sales",
    category: "Social Ads",
    clientType: "D2C Fashion SME • Sri Lanka",
    resultBadge: "5.2x Ad ROAS",
    resultSecondary: "+310% DMs",
    description:
      "Scroll-stopping carousel creatives, TikTok lookbook cuts, and retargeting ad copy built for instant WhatsApp orders.",
    accent: "from-rose-500 to-red-600",
    badgeClass: "border-rose-200 bg-rose-50 text-rose-700",
    icon: Sparkles,
    previewType: "social-alt",
  },
  {
    id: "solaris-energy-reel",
    title: "Solaris CleanTech — Commercial Reel",
    category: "Video & 3D",
    clientType: "Enterprise Energy • Colombo",
    resultBadge: "3.4x Watch Time",
    resultSecondary: "68% Completion",
    description:
      "Motion-tracked commercial video ad blending aerial footage with sharp 3D HUD energy telemetry overlays.",
    accent: "from-red-600 to-rose-500",
    badgeClass: "border-red-200 bg-red-50 text-red-700",
    icon: Play,
    previewType: "video",
  },
];

function ProjectPreview({ type, accent }) {
  return (
    <div className="relative h-48 w-full overflow-hidden rounded-t-2xl border-b border-slate-200 bg-slate-50 p-4">
      {/* Subtle gradient glow */}
      <div
        aria-hidden="true"
        className={`absolute -right-10 -top-10 h-36 w-36 rounded-full bg-gradient-to-br ${accent} opacity-15 blur-2xl transition-opacity duration-300 group-hover:opacity-30`}
      />

      {type === "web" || type === "web-alt" ? (
        <div className="relative flex h-full flex-col rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
          <div className="flex items-center gap-1.5 border-b border-slate-100 pb-2">
            <span className="h-2 w-2 rounded-full bg-red-600" />
            <span className="h-2 w-2 rounded-full bg-rose-400" />
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            <div className="ml-2 h-2.5 w-28 rounded-full bg-slate-100" />
          </div>
          <div className="mt-3 grid flex-1 grid-cols-12 gap-2.5">
            <div className="col-span-7 flex flex-col justify-between">
              <div className="space-y-1.5">
                <div className={`h-2.5 w-16 rounded-full bg-gradient-to-r ${accent}`} />
                <div className="h-3 w-full rounded bg-slate-200" />
                <div className="h-3 w-4/5 rounded bg-slate-100" />
              </div>
              <div className="flex gap-2">
                <div className={`h-5 w-16 rounded-full bg-gradient-to-r ${accent}`} />
                <div className="h-5 w-14 rounded-full border border-slate-200 bg-slate-50" />
              </div>
            </div>
            <div className="col-span-5 rounded-lg border border-slate-200 bg-slate-50 p-2 flex flex-col justify-end">
              <div className="flex items-end gap-1 h-14">
                {[45, 70, 55, 90, 100].map((v, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-t bg-gradient-to-t ${accent} opacity-85`}
                    style={{ height: `${v}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : type === "social" || type === "social-alt" ? (
        <div className="relative flex h-full items-center justify-center gap-3">
          <div className="flex h-full w-36 flex-col justify-between rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
            <div className="flex items-center gap-2">
              <div className={`h-5 w-5 rounded-full bg-gradient-to-br ${accent}`} />
              <div className="h-2 w-16 rounded bg-slate-200" />
            </div>
            <div className={`my-2 flex-1 rounded-lg bg-gradient-to-br ${accent} opacity-15 border border-red-200`} />
            <div className="flex justify-between">
              <div className="h-2 w-8 rounded bg-slate-200" />
              <div className="h-2 w-10 rounded bg-red-500/70" />
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-2">
            <div className="rounded-xl border border-slate-200 bg-white p-2.5 shadow-sm">
              <div className="text-[10px] font-medium text-slate-500">CTR Lift</div>
              <div className="text-sm font-extrabold text-slate-900">+4.8%</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-2.5 shadow-sm">
              <div className="text-[10px] font-medium text-slate-500">Lead Cost</div>
              <div className="text-sm font-extrabold text-red-600">-42%</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative flex h-full items-center justify-center rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
          {/* 3D / Video timeline aesthetic */}
          <div
            aria-hidden="true"
            className={`h-24 w-24 rotate-12 rounded-2xl border border-red-200 bg-gradient-to-br ${accent} opacity-20 shadow-[0_0_40px_rgba(220,38,38,0.2)] transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110`}
          />
          <div className="absolute flex h-11 w-11 items-center justify-center rounded-full border border-red-200 bg-red-600 shadow-lg">
            <Play className="h-4 w-4 text-white fill-white ml-0.5" />
          </div>
          <div className="absolute bottom-2.5 left-3 right-3 flex items-center gap-2">
            <div className="h-1 flex-1 rounded-full bg-slate-200 overflow-hidden">
              <div className={`h-full w-2/3 rounded-full bg-gradient-to-r ${accent}`} />
            </div>
            <span className="text-[10px] font-mono text-slate-500">00:15</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="work" className="relative bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-red-200 bg-red-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-red-600">
              Selected Case Studies
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-jakarta)] text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Work That Drives{" "}
              <span className="text-gradient-brand">Measurable Growth</span>
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Filter across web builds, high-ROAS social campaigns, and 3D
              commercial visuals crafted for ambitious local and global brands.
            </p>
          </div>

          {/* Interactive Category Tabs */}
          <div
            role="tablist"
            aria-label="Portfolio categories"
            className="inline-flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-slate-100/80 p-1.5 self-start"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-[0_6px_18px_rgba(220,38,38,0.28)]"
                      : "text-slate-600 hover:bg-white hover:text-red-600"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => {
            const ResultIcon = project.icon;
            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-red-400 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]"
              >
                <ProjectPreview
                  type={project.previewType}
                  accent={project.accent}
                />

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-medium text-slate-500">
                        {project.clientType}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${project.badgeClass}`}
                      >
                        <ResultIcon className="h-3 w-3" />
                        {project.resultBadge}
                      </span>
                    </div>

                    <h3 className="mt-3 font-[family-name:var(--font-jakarta)] text-lg font-bold text-slate-950 group-hover:text-red-600 transition-colors">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                      {project.category} • {project.resultSecondary}
                    </span>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-800 transition-colors hover:text-red-600"
                    >
                      <span>Build Similar</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
