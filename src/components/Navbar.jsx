"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, ArrowUpRight, LogOut } from "lucide-react";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import AuthModal from "@/components/AuthModal";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Packages", href: "#packages" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/vibeads",
    hoverClass: "hover:border-[#1877F2]/40 hover:bg-[#1877F2]/10 hover:text-[#1877F2]",
    path: "M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z",
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@vibeads",
    hoverClass: "hover:border-slate-900/35 hover:bg-slate-900/10 hover:text-slate-950",
    path: "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z",
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/94783151136",
    hoverClass: "hover:border-[#16A34A]/45 hover:bg-[#25D366]/15 hover:text-[#16A34A]",
    path: "M12.03 2a9.97 9.97 0 0 0-8.49 15.22L2 22l4.91-1.48A9.97 9.97 0 1 0 12.03 2zm5.82 14.13c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.9 2.15.07.15.12.32.02.51-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.26.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z",
  },
];

function SocialIconLinks({ className = "" }) {
  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      {SOCIAL_LINKS.map((social) => (
        <a
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`VibeAds Studio on ${social.name}`}
          title={social.name}
          className={`flex h-8 w-8 items-center justify-center rounded-full border border-[#d8cdbc] bg-white/80 text-slate-700 shadow-xs transition-all duration-200 hover:-translate-y-0.5 ${social.hoverClass}`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="h-3.5 w-3.5"
          >
            <path d={social.path} />
          </svg>
        </a>
      ))}
    </div>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [authMode, setAuthMode] = useState(null); // "signin" | "signup" | null
  const [user, setUser] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const openAuth = (mode) => {
    setMobileOpen(false);
    setAuthMode(mode);
  };

  const handleSignOut = async () => {
    if (auth) {
      await signOut(auth).catch(() => null);
    }
    setUser(null);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "bg-[#EFE8DD]/95 backdrop-blur-xl border-b border-[#dfd4c3] shadow-[0_8px_28px_rgba(15,23,42,0.08)]"
            : "bg-[#EFE8DD] border-b border-[#e4dacb]"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          {/* Official Brand Logo */}
          <a
            href="#"
            className="group flex shrink-0 items-center focus:outline-none"
            aria-label="VibeAds Studio Home"
          >
            <Image
              src="/vibeads Studio logo transperency.png"
              alt="VibeAds Studio official logo"
              width={110}
              height={90}
              priority
              className="h-9 sm:h-10 w-auto object-contain drop-shadow-[0_1px_2px_rgba(15,23,42,0.22)] transition-transform duration-300 group-hover:scale-105"
            />
          </a>

          {/* Desktop Nav */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center md:gap-4 lg:gap-6"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-sm font-semibold text-slate-800 transition-colors duration-200 hover:text-red-600"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Header Right Corner: Socials, Order Now, Sign In & Sign Up */}
          <div className="flex items-center gap-2 lg:gap-2.5">
            <SocialIconLinks className="hidden lg:flex" />

            <a
              href="#contact"
              className="hidden md:inline-flex whitespace-nowrap items-center gap-1 rounded-full bg-gradient-to-r from-red-600 to-rose-600 px-3.5 lg:px-4 py-2 text-xs lg:text-sm font-semibold text-white shadow-[0_6px_18px_rgba(220,38,38,0.25)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_10px_24px_rgba(220,38,38,0.38)]"
            >
              <span>Order Now</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {user ? (
              <div className="hidden sm:flex items-center gap-2">
                <span className="rounded-full border border-[#d8cdbc] bg-white/90 px-3 py-1.5 text-xs font-bold text-slate-800">
                  Hi, {user.name}
                </span>
                <button
                  type="button"
                  onClick={handleSignOut}
                  aria-label="Sign Out"
                  className="inline-flex items-center gap-1 rounded-full border border-[#d8cdbc] bg-white/85 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-red-400 hover:text-red-600 cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openAuth("signin")}
                  className="whitespace-nowrap rounded-full border border-[#d4c7b4] bg-white/85 px-3.5 py-2 text-xs lg:text-sm font-semibold text-slate-900 shadow-xs transition-all duration-200 hover:border-red-400 hover:bg-white hover:text-red-600 cursor-pointer"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => openAuth("signup")}
                  className="whitespace-nowrap rounded-full bg-slate-950 px-3.5 py-2 text-xs lg:text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-red-600 cursor-pointer"
                >
                  Sign Up
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="inline-flex md:hidden items-center justify-center rounded-xl border border-[#d8cdbc] bg-white/80 p-2.5 text-slate-800 transition-colors hover:border-red-400 hover:text-red-600"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-[#dfd4c3] bg-[#EFE8DD]/95 backdrop-blur-xl px-4 pb-6 pt-4 shadow-lg">
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-2">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="rounded-xl px-4 py-3 text-base font-semibold text-slate-800 transition-colors hover:bg-white/60 hover:text-red-600"
                >
                  {item.label}
                </a>
              ))}

              <div className="flex items-center justify-between px-4 pt-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                  Connect
                </span>
                <SocialIconLinks />
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-3">
                {user ? (
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="col-span-2 flex items-center justify-center gap-2 rounded-full border border-[#d4c7b4] bg-white px-4 py-2.5 text-sm font-semibold text-slate-900"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Sign Out ({user.name})</span>
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => openAuth("signin")}
                      className="rounded-full border border-[#d4c7b4] bg-white/90 px-4 py-2.5 text-sm font-semibold text-slate-900"
                    >
                      Sign In
                    </button>
                    <button
                      type="button"
                      onClick={() => openAuth("signup")}
                      className="rounded-full bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white"
                    >
                      Sign Up
                    </button>
                  </>
                )}
              </div>

              <a
                href="#contact"
                onClick={handleLinkClick}
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-rose-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(220,38,38,0.28)]"
              >
                <span>Order Now</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </nav>
          </div>
        )}
      </header>

      {authMode && (
        <AuthModal
          initialMode={authMode}
          onClose={() => setAuthMode(null)}
          onSuccess={(userInfo) => setUser(userInfo)}
        />
      )}
    </>
  );
}
