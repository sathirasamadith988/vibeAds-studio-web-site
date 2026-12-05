"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const WORDS = [
  { text: "ADVERTISING", startPct: 10, endPct: 89 },
  { text: "BRANDING", startPct: 16, endPct: 83 },
  { text: "SOCIAL ADS", startPct: 12, endPct: 87 },
  { text: "3D VISUALS", startPct: 13, endPct: 86 },
];

const WRITE_MS = 1850;
const HOLD_MS = 1400;
const RESET_MS = 500;
const CYCLE_MS = WRITE_MS + HOLD_MS + RESET_MS;

export default function AnimatedHeroArt() {
  const [frame, setFrame] = useState({
    wordIndex: 0,
    revealPct: 100,
    penX: 89,
    penBobY: 0,
    penTilt: 0,
    isWriting: false,
    textOpacity: 1,
  });

  useEffect(() => {
    let rafId;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const wordIndex = Math.floor(elapsed / CYCLE_MS) % WORDS.length;
      const phaseTime = elapsed % CYCLE_MS;
      const current = WORDS[wordIndex];
      const span = current.endPct - current.startPct;

      if (phaseTime < WRITE_MS) {
        // Smooth ease-in-out writing progression
        const t = phaseTime / WRITE_MS;
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        const revealPct = eased * 100;
        const penX = current.startPct + span * eased;
        const penBobY = Math.sin(t * Math.PI * 14) * 3.2;
        const penTilt = Math.sin(t * Math.PI * 10) * 3.5;

        setFrame({
          wordIndex,
          revealPct,
          penX,
          penBobY,
          penTilt,
          isWriting: true,
          textOpacity: 1,
        });
      } else if (phaseTime < WRITE_MS + HOLD_MS) {
        // Brief pause after completing the word
        const holdT = (phaseTime - WRITE_MS) / HOLD_MS;
        setFrame({
          wordIndex,
          revealPct: 100,
          penX: current.endPct + 1.5,
          penBobY: Math.sin(holdT * Math.PI * 2) * 1.2 + 1.5,
          penTilt: 2,
          isWriting: false,
          textOpacity: 1,
        });
      } else {
        // Smooth fade & hand return to the start of the next word
        const resetT = (phaseTime - WRITE_MS - HOLD_MS) / RESET_MS;
        const nextWord = WORDS[(wordIndex + 1) % WORDS.length];
        const easedReset = 1 - Math.pow(1 - resetT, 3);
        const penX =
          current.endPct +
          1.5 +
          (nextWord.startPct - (current.endPct + 1.5)) * easedReset;

        setFrame({
          wordIndex,
          revealPct: 100,
          penX,
          penBobY: Math.sin(resetT * Math.PI) * 4,
          penTilt: -4 * Math.sin(resetT * Math.PI),
          isWriting: false,
          textOpacity: Math.max(0, 1 - resetT * 1.4),
        });
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const activeWord = WORDS[frame.wordIndex];

  return (
    <div className="relative mx-auto w-full max-w-[540px] select-none overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.12)]">
      {/* Base Word-Cloud & Red Brush Stroke Artwork */}
      <div className="relative aspect-[720/515] w-full">
        <Image
          src="/c-channel-city-channel-hassan-ho-hassan-news-satellite-channels-hfujuvpheo.avif"
          alt="VibeAds Studio animated advertising word cloud illustration"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 540px"
          className="object-cover"
        />

        {/* Feathered Red Brush Interior Mask (replaces static letters while preserving real brush edges) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 top-[34.5%] h-[30%] bg-gradient-to-r from-[#d80000] via-[#ee0606] to-[#d50000] blur-[2px]"
        />

        {/* Feathered Word-Cloud Patch over bottom-right static raster hand */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-[32.5%] w-[53%] overflow-hidden"
          style={{
            background:
              "radial-gradient(ellipse at 70% 75%, #f5f6f8 68%, rgba(245,246,248,0.88) 84%, transparent 100%)",
          }}
        >
          <div className="relative h-full w-full font-[family-name:var(--font-jakarta)] font-extrabold uppercase tracking-tight text-slate-500/75">
            <span className="absolute left-[10%] top-[12%] text-[10px] sm:text-xs text-slate-600/80">
              MEDIA
            </span>
            <span className="absolute left-[38%] top-[10%] text-xs sm:text-sm text-slate-700/85">
              CREATIVE
            </span>
            <span className="absolute left-[8%] top-[36%] text-xs sm:text-base text-slate-700/80">
              DIGITAL
            </span>
            <span className="absolute left-[46%] top-[38%] text-[10px] sm:text-xs text-slate-500/80">
              GROWTH
            </span>
            <span className="absolute left-[16%] bottom-[14%] text-xs sm:text-sm text-slate-600/75">
              STRATEGY
            </span>
            <span className="absolute right-[10%] bottom-[16%] -rotate-90 origin-bottom-right text-[10px] sm:text-xs text-slate-500/75">
              STUDIO
            </span>
          </div>
        </div>

        {/* Animated Kinetic Text Written Across the Red Brush Banner */}
        <div
          className="pointer-events-none absolute inset-x-0 top-[35%] flex h-[29%] items-center justify-center px-[6%]"
          style={{ opacity: frame.textOpacity }}
        >
          <div className="relative flex w-full items-center justify-center">
            <span
              className="block w-full text-center font-[family-name:var(--font-jakarta)] text-[clamp(1.6rem,4.3vw,3.15rem)] font-black uppercase tracking-[0.04em] text-white drop-shadow-[0_2px_6px_rgba(120,0,0,0.35)]"
              style={{
                clipPath: `inset(0 ${Math.max(0, 100 - frame.revealPct)}% 0 0)`,
              }}
            >
              {activeWord.text}
            </span>
          </div>
        </div>

        {/* Animated Writing Hand + Black Pen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-20 will-change-transform"
          style={{
            left: `${frame.penX}%`,
            top: `${55 + frame.penBobY}%`,
            transform: `translate(-8%, -8%) rotate(${frame.penTilt}deg)`,
          }}
        >
          {/* Subtle pen-nib contact glow while writing */}
          {frame.isWriting && (
            <span className="absolute -left-1.5 -top-1.5 h-3.5 w-3.5 rounded-full bg-white/80 blur-[3px] animate-pulse" />
          )}

          {/* Vector Hand & Pen Illustration (nib anchored near top-left 4,4) */}
          <svg
            viewBox="0 0 180 150"
            className="h-24 w-28 sm:h-28 sm:w-32 md:h-32 md:w-36 drop-shadow-[0_12px_18px_rgba(15,23,42,0.32)]"
            fill="none"
          >
            <defs>
              <linearGradient id="penBody" x1="4" y1="4" x2="120" y2="95" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="50%" stopColor="#334155" />
                <stop offset="100%" stopColor="#020617" />
              </linearGradient>
              <linearGradient id="skinTone" x1="40" y1="20" x2="170" y2="140" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#fcd5b5" />
                <stop offset="60%" stopColor="#f4b98d" />
                <stop offset="100%" stopColor="#e29a6a" />
              </linearGradient>
              <linearGradient id="skinShadow" x1="50" y1="50" x2="160" y2="140" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#eab082" />
                <stop offset="100%" stopColor="#cf8253" />
              </linearGradient>
            </defs>

            {/* Black Stylus / Pen */}
            <path d="M2 2 L16 9 L12 17 Z" fill="#1e293b" />
            <path d="M2 2 L7 5 L5 8 Z" fill="#f8fafc" />
            <path
              d="M14 10 L118 76 C122 79 123 84 120 88 C117 91 112 91 108 88 L10 17 Z"
              fill="url(#penBody)"
            />
            {/* Metallic Pen Ring Accent */}
            <path d="M26 17 L30 19 L25 27 L21 24 Z" fill="#e2e8f0" />

            {/* Back Fingers Curled */}
            <path
              d="M78 52 C68 58 66 72 76 80 L98 94 C108 99 118 90 112 80 Z"
              fill="url(#skinShadow)"
            />
            <path
              d="M90 66 C80 73 79 87 89 95 L112 108 C121 112 130 103 124 93 Z"
              fill="url(#skinShadow)"
            />

            {/* Main Palm & Wrist Extending to Bottom-Right */}
            <path
              d="M62 28 C82 20 108 26 128 45 L178 96 L152 148 L88 108 C72 98 62 78 60 58 Z"
              fill="url(#skinTone)"
            />

            {/* Thumb Pressing Pen */}
            <path
              d="M38 28 C48 22 65 26 74 37 C80 44 76 55 66 56 C55 57 42 50 36 41 C33 36 34 31 38 28 Z"
              fill="url(#skinTone)"
              stroke="#d99366"
              strokeWidth="1.2"
            />

            {/* Index Finger Guiding Pen */}
            <path
              d="M44 18 C54 11 72 13 84 22 C93 29 90 41 79 42 C66 43 51 35 43 26 C40 23 41 20 44 18 Z"
              fill="url(#skinTone)"
              stroke="#d99366"
              strokeWidth="1.2"
            />
          </svg>
        </div>

        {/* Live Writing Indicator Pill */}
        <div className="pointer-events-none absolute left-3.5 top-3.5 flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 px-3 py-1 text-[11px] font-bold text-slate-700 shadow-sm backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-red-600 animate-ping" />
          <span>CREATING LIVE</span>
        </div>
      </div>
    </div>
  );
}
