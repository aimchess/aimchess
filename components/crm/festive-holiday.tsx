"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { X, Sparkles } from "lucide-react";

const SNOWFLAKES = [
  { id: 1, left: "4%", size: 12, duration: 11, delay: 0, opacity: 0.45 },
  { id: 2, left: "9%", size: 16, duration: 14, delay: 2.2, opacity: 0.35 },
  { id: 3, left: "15%", size: 10, duration: 9.5, delay: 1.1, opacity: 0.5 },
  { id: 4, left: "21%", size: 14, duration: 13, delay: 4.0, opacity: 0.4 },
  { id: 5, left: "27%", size: 18, duration: 15, delay: 0.7, opacity: 0.3 },
  { id: 6, left: "33%", size: 11, duration: 10.5, delay: 3.1, opacity: 0.45 },
  { id: 7, left: "39%", size: 15, duration: 12.5, delay: 5.2, opacity: 0.35 },
  { id: 8, left: "45%", size: 12, duration: 11.5, delay: 1.8, opacity: 0.5 },
  { id: 9, left: "51%", size: 17, duration: 14.5, delay: 3.7, opacity: 0.35 },
  { id: 10, left: "57%", size: 10, duration: 10, delay: 0.4, opacity: 0.45 },
  { id: 11, left: "63%", size: 14, duration: 13.5, delay: 2.9, opacity: 0.4 },
  { id: 12, left: "69%", size: 12, duration: 11, delay: 4.6, opacity: 0.45 },
  { id: 13, left: "75%", size: 16, duration: 14, delay: 1.5, opacity: 0.35 },
  { id: 14, left: "81%", size: 11, duration: 9.8, delay: 3.4, opacity: 0.5 },
  { id: 15, left: "87%", size: 15, duration: 12.8, delay: 0.9, opacity: 0.35 },
  { id: 16, left: "93%", size: 13, duration: 11.8, delay: 2.6, opacity: 0.45 },
  { id: 17, left: "97%", size: 10, duration: 10.2, delay: 4.1, opacity: 0.4 },
];

export function FestiveSnowfall() {
  const { data: session } = useSession();
  const userRole = ((session?.user as any)?.role || "").toUpperCase();

  if (userRole !== "STUDENT") return null;

  return (
    <>
      <style jsx global>{`
        @keyframes aim-snowfall {
          0% {
            transform: translateY(-10vh) translateX(0px) rotate(0deg);
          }
          50% {
            transform: translateY(50vh) translateX(14px) rotate(180deg);
          }
          100% {
            transform: translateY(105vh) translateX(-10px) rotate(360deg);
          }
        }
        .aim-snowflake {
          animation-name: aim-snowfall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }
        @media (prefers-reduced-motion: reduce) {
          .aim-snowflake {
            animation: none;
            display: none;
          }
        }
      `}</style>

      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-40 overflow-hidden select-none"
      >
        {SNOWFLAKES.map((flake) => (
          <span
            key={flake.id}
            className="aim-snowflake absolute -top-6 text-sky-300 drop-shadow-[0_1px_2px_rgba(14,116,144,0.25)]"
            style={{
              left: flake.left,
              fontSize: `${flake.size}px`,
              opacity: flake.opacity,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
            }}
          >
            ❄️
          </span>
        ))}
      </div>
    </>
  );
}

export function FestiveHolidayBanner() {
  const { data: session } = useSession();
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("aim_festive_banner_dismissed") === "1") {
      setDismissed(true);
    }
  }, []);

  const userRole = ((session?.user as any)?.role || "").toUpperCase();
  if (userRole !== "STUDENT" || dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    if (typeof window !== "undefined") {
      sessionStorage.setItem("aim_festive_banner_dismissed", "1");
    }
  };

  return (
    <div className="mb-5 relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-800 via-teal-800 to-rose-900 text-white px-4 py-3.5 sm:px-6 shadow-md border border-emerald-500/30">
      <div className="absolute -right-6 -top-6 w-28 h-28 bg-amber-400/15 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute left-1/3 -bottom-8 w-32 h-24 bg-emerald-400/15 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center text-xl shrink-0 shadow-sm">
            🎄
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-extrabold text-sm sm:text-base tracking-tight flex items-center gap-1.5">
                Merry Christmas &amp; Happy New Year!
                <span aria-hidden="true">✨🎁</span>
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/30">
                <Sparkles className="w-3 h-3" />
                Holiday Season
              </span>
            </div>
            <p className="text-xs text-emerald-100/90 mt-0.5 leading-snug">
              Wishing our young chess champions joyful holidays &amp; a brilliant New Year of checkmates! ♟️❄️
            </p>
          </div>
        </div>

        <button
          onClick={handleDismiss}
          aria-label="Dismiss holiday banner"
          className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
