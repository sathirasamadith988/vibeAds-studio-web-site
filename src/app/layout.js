import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata = {
  title: "VibeAds Studio (@vibeads) — Designing for a Digital World",
  description:
    "Sri Lanka & Global digital advertising and multimedia production agency. High-speed websites, scroll-stopping Facebook & TikTok ad campaigns, brand identities, and 3D commercial visuals.",
  keywords: [
    "VibeAds Studio",
    "vibeads",
    "Digital Agency Sri Lanka",
    "Web Development Sri Lanka",
    "Social Media Marketing",
    "TikTok Ads",
    "Facebook Ads",
    "3D Animation",
    "Brand Identity",
  ],
  openGraph: {
    title: "VibeAds Studio — Designing for a Digital World",
    description:
      "We craft high-speed websites, scroll-stopping Facebook & TikTok ad campaigns, distinct brand identities, and 3D commercial visuals that turn attention into revenue.",
    type: "website",
    locale: "en_US",
    siteName: "VibeAds Studio",
  },
  twitter: {
    card: "summary_large_image",
    title: "VibeAds Studio — Designing for a Digital World",
    description:
      "High-speed websites, social ads, brand identities, and 3D visuals from Sri Lanka to the world.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white text-slate-900 selection:bg-red-600/15 selection:text-red-700 flex flex-col">
        {children}

        {/* Floating WhatsApp Quick-Chat CTA */}
        <a
          href="https://wa.me/94783151136"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with VibeAds Studio on WhatsApp"
          className="fixed bottom-6 right-6 z-50 group flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.38)] transition-all duration-300 hover:scale-105 hover:bg-[#1EBE5D] hover:shadow-[0_14px_34px_rgba(37,211,102,0.52)]"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="h-7 w-7 text-white transition-transform duration-300 group-hover:rotate-12"
          >
            <path d="M12.03 2a9.97 9.97 0 0 0-8.49 15.22L2 22l4.91-1.48A9.97 9.97 0 1 0 12.03 2zm5.82 14.13c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.9 2.15.07.15.12.32.02.51-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.26.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
          </svg>
        </a>
      </body>
    </html>
  );
}
