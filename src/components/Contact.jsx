"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Send,
  Phone,
  Mail,
  Share2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MapPin,
} from "lucide-react";

const SERVICE_OPTIONS = [
  "Starter Vibe",
  "Growth Engine",
  "Global Enterprise",
  "Web Development",
  "Social Media Marketing",
  "Brand Identity & Design",
  "Commercial Video Production",
  "3D Animation & Visuals",
  "Education & Institute Branding",
  "Custom Inquiry",
];

export default function Contact({ selectedPackage = "Growth Engine", onPackageChange }) {
  const [formData, setFormData] = useState({
    name: "",
    contactInfo: "",
    details: "",
  });
  const [localPackage, setLocalPackage] = useState(selectedPackage);

  const [status, setStatus] = useState({
    loading: false,
    type: null, // "success" | "error" | null
    message: "",
  });

  const activePackage = onPackageChange ? selectedPackage : localPackage;

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "servicePackage") {
      if (onPackageChange) {
        onPackageChange(value);
      } else {
        setLocalPackage(value);
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    if (status.type) {
      setStatus({ loading: false, type: null, message: "" });
    }
  };

  const validateClient = () => {
    if (formData.name.trim().length < 2) {
      return "Please enter your name (at least 2 characters).";
    }
    if (formData.contactInfo.trim().length < 5) {
      return "Please enter a valid email address or WhatsApp number.";
    }
    if (formData.details.trim().length < 10) {
      return "Please tell us a bit more about your project (at least 10 characters).";
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateClient();
    if (validationError) {
      setStatus({ loading: false, type: "error", message: validationError });
      return;
    }

    setStatus({ loading: true, type: null, message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          servicePackage: activePackage,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to submit your inquiry.");
      }

      setStatus({
        loading: false,
        type: "success",
        message:
          data.message ||
          "Thank you! Your brief has been sent to VibeAds Studio.",
      });

      setFormData({
        name: "",
        contactInfo: "",
        details: "",
      });
    } catch (error) {
      setStatus({
        loading: false,
        type: "error",
        message:
          error.message ||
          "Something went wrong. Please message us on WhatsApp (+94 78 3151 136).",
      });
    }
  };

  return (
    <>
      <section
        id="contact"
        className="relative border-t border-slate-200 bg-white py-20 sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-red-500/8 blur-[140px]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center rounded-full border border-red-200 bg-red-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-red-600">
              Start Your Project
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-jakarta)] text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Ready to <span className="text-gradient-brand">Glow Up</span> Your
              Brand?
            </h2>
            <p className="mt-4 text-base text-slate-600">
              Share your goals below and get a tailored strategy &amp; quote from
              our Sri Lanka studio within 2 hours.
            </p>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Contact Form */}
            <div className="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-[0_20px_50px_rgba(15,23,42,0.06)]">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Kasun Perera"
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-red-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-red-600"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-info"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      Email / WhatsApp Number
                    </label>
                    <input
                      id="contact-info"
                      name="contactInfo"
                      type="text"
                      required
                      value={formData.contactInfo}
                      onChange={handleChange}
                      placeholder="you@brand.com or +94 77..."
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-red-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-red-600"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-package"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                  >
                    Service / Package
                  </label>
                  <select
                    id="contact-package"
                    name="servicePackage"
                    value={activePackage}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 transition-colors focus:border-red-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-red-600"
                  >
                    {SERVICE_OPTIONS.map((option) => (
                      <option
                        key={option}
                        value={option}
                        className="bg-white text-slate-900"
                      >
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-details"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="contact-details"
                    name="details"
                    rows={4}
                    required
                    value={formData.details}
                    onChange={handleChange}
                    placeholder="Tell us about your business, target audience, timeline, or links you love..."
                    className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-red-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-red-600"
                  />
                </div>

                {/* Toast / Inline Feedback */}
                {status.type && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
                      status.type === "success"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                        : "border-red-200 bg-red-50 text-red-700"
                    }`}
                  >
                    {status.type === "success" ? (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                    ) : (
                      <AlertCircle className="h-5 w-5 shrink-0 text-red-600" />
                    )}
                    <span>{status.message}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status.loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-600 via-rose-600 to-red-700 px-7 py-3.5 text-base font-semibold text-white shadow-[0_10px_28px_rgba(220,38,38,0.28)] transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_14px_34px_rgba(220,38,38,0.4)] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  {status.loading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>Sending Brief...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Project Brief</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Direct Contact Channels Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl border border-slate-200 bg-slate-50/90 p-6 sm:p-8 shadow-sm">
                <span className="text-xs font-bold uppercase tracking-widest text-red-600">
                  Direct Channels
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-jakarta)] text-2xl font-bold text-slate-950">
                  Let&apos;s Talk Strategy
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Prefer a quick chat? Reach our creative producers directly on
                  WhatsApp, email, or TikTok.
                </p>

                <div className="mt-7 space-y-4">
                  <a
                    href="https://wa.me/94783151136"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:border-red-400 hover:shadow-md"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        WhatsApp / Phone
                      </p>
                      <p className="text-sm sm:text-base font-bold text-slate-950 group-hover:text-red-600 transition-colors">
                        +94 78 3151 136
                      </p>
                    </div>
                  </a>

                  <a
                    href="mailto:studiovibeads@gmail.com"
                    className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:border-red-400 hover:shadow-md"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-slate-500">Email</p>
                      <p className="text-sm sm:text-base font-bold text-slate-950 group-hover:text-red-600 transition-colors break-all">
                        studiovibeads@gmail.com
                      </p>
                    </div>
                  </a>

                  <a
                    href="https://www.tiktok.com/@vibeads"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:border-red-400 hover:shadow-md"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-700">
                      <Share2 className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        TikTok / Socials
                      </p>
                      <p className="text-sm sm:text-base font-bold text-slate-950 group-hover:text-red-600 transition-colors">
                        @vibeads
                      </p>
                    </div>
                  </a>
                </div>

                <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-medium text-slate-600">
                  <MapPin className="h-4 w-4 text-red-600 shrink-0" />
                  <span>Based in Sri Lanka • Serving Global Clients Worldwide</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Footer */}
      <footer className="border-t border-slate-200 bg-slate-50 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-200/80 bg-white p-1 shadow-sm">
              <Image
                src="/vibeads-mark.png"
                alt="VibeAds Studio logo"
                width={36}
                height={36}
                className="h-full w-full object-contain"
              />
            </span>
            <div>
              <p className="font-[family-name:var(--font-jakarta)] text-sm font-bold text-slate-950">
                VibeAds Studio (@vibeads)
              </p>
              <p className="text-xs text-slate-500">
                Designing for a Digital World
              </p>
            </div>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-slate-600"
          >
            <a href="#services" className="hover:text-red-600 transition-colors">
              Services
            </a>
            <a href="#work" className="hover:text-red-600 transition-colors">
              Work
            </a>
            <a href="#packages" className="hover:text-red-600 transition-colors">
              Packages
            </a>
            <a href="#why-us" className="hover:text-red-600 transition-colors">
              Why Us
            </a>
            <a href="#contact" className="hover:text-red-600 transition-colors">
              Contact
            </a>
          </nav>

          <p className="text-xs text-slate-500">
            © 2026 VibeAds Studio. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
