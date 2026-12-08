"use client";

import React from "react";
import Link from "next/link";
import {
  Sparkles,
  Users,
  User,
  Crown,
  BookOpen,
  Trophy,
  Award,
  Clock,
  Laptop,
  CheckCircle2,
  MessageCircle,
  ArrowRight,
  ShieldCheck,
  Target,
  Calendar,
  Gift,
} from "lucide-react";

const ONE_TO_ONE_PACKAGES = [
  {
    name: "STARTER",
    sessions: 4,
    priceRM: 180,
    perSession: "RM 45.00 / session",
    badge: null,
    cta: "GREAT TO START!",
    accent: "border-orange-300 bg-orange-50/40",
    btnClass: "bg-orange-500 hover:bg-orange-600 text-white",
    features: [
      "4 One-to-One Classes",
      "Personalized Guidance",
      "Assignments & Puzzles",
      "Progress Feedback",
    ],
  },
  {
    name: "SILVER",
    sessions: 8,
    priceRM: 336,
    perSession: "RM 42.00 / session",
    badge: "MOST POPULAR",
    cta: "BEST FOR PROGRESS!",
    accent: "border-sky-400 bg-sky-50/50 ring-2 ring-sky-400/30",
    btnClass: "bg-sky-700 hover:bg-sky-800 text-white",
    features: [
      "8 One-to-One Classes",
      "Personalized Guidance",
      "Assignments & Puzzles",
      "Progress Feedback",
      "10% Discount",
    ],
  },
  {
    name: "GOLD",
    sessions: 16,
    priceRM: 640,
    perSession: "RM 40.00 / session",
    badge: null,
    cta: "BEST VALUE!",
    accent: "border-amber-300 bg-amber-50/40",
    btnClass: "bg-amber-500 hover:bg-amber-600 text-white",
    features: [
      "16 One-to-One Classes",
      "Personalized Guidance",
      "Assignments & Puzzles",
      "Progress Feedback",
      "15% Discount",
    ],
  },
  {
    name: "DIAMOND",
    sessions: 24,
    priceRM: 912,
    perSession: "RM 38.00 / session",
    badge: null,
    cta: "CHAMPION'S CHOICE!",
    accent: "border-blue-400 bg-blue-50/40",
    btnClass: "bg-blue-700 hover:bg-blue-800 text-white",
    features: [
      "24 One-to-One Classes",
      "Personalized Guidance",
      "Assignments & Puzzles",
      "Progress Feedback",
      "20% Discount • Priority Support",
    ],
  },
];

const GROUP_PACKAGES = [
  {
    name: "SILVER",
    sessions: 8,
    priceRM: 130,
    perSession: "RM 16.25 / session",
    features: [
      "Expert Coaching",
      "Interactive Learning",
      "Assignments & Puzzles",
    ],
  },
  {
    name: "GOLD",
    sessions: 16,
    priceRM: 250,
    perSession: "RM 15.63 / session",
    features: [
      "Expert Coaching",
      "Interactive Learning",
      "Assignments & Puzzles",
      "10% Discount",
    ],
  },
  {
    name: "DIAMOND",
    sessions: 24,
    priceRM: 370,
    perSession: "RM 15.42 / session",
    features: [
      "Expert Coaching",
      "Interactive Learning",
      "Assignments & Puzzles",
      "15% Discount",
    ],
  },
];

export default function MalaysiaFeesPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased flex flex-col selection:bg-sky-500 selection:text-white">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white text-xs py-2.5 px-4 shadow-sm">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-base">🇲🇾</span>
            <span className="font-extrabold uppercase tracking-wide">
              Now Open in Malaysia • Official Student Pricing
            </span>
            <span className="hidden md:inline text-sky-200">
              • Premium Online Chess Coaching for Kids & Teens (5–17 Years)
            </span>
          </div>
          <a
            href="https://wa.me/919903452493?text=Hi%20AIM%20Chess%20Academy%2C%20I%20am%20from%20Malaysia%20and%20would%20like%20to%20enroll%20for%20chess%20classes"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-3 py-1 rounded-full text-[11px] transition-all shadow-sm"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp: +91 9903452493</span>
          </a>
        </div>
      </div>

      {/* Header */}
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur-md sticky top-0 z-50 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-white shadow-sm border border-slate-200 shrink-0 flex items-center justify-center">
              <img src="/aim-logo.jpeg" alt="AIM Chess Academy" className="w-full h-full object-cover" />
            </div>
            <div>
              <h1 className="font-extrabold text-sm sm:text-base text-slate-900 tracking-tight flex items-center gap-2">
                AIM Chess Academy
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold border border-amber-200 flex items-center gap-1">
                  <span>🇲🇾</span> Malaysia Official Fees (MYR)
                </span>
              </h1>
              <p className="text-xs text-slate-500">Achieve • Inspire • Maintain</p>
            </div>
          </div>
          <Link
            href="/admission?country=malaysia"
            className="flex items-center gap-1.5 text-xs font-bold text-white bg-sky-600 hover:bg-sky-500 px-4 py-2 rounded-xl transition-all shadow-md shadow-sky-600/20"
          >
            <span>Enroll Now (Malaysia)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-blue-950 via-slate-900 to-slate-950 text-white py-12 px-4 shadow-inner relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-extrabold border border-amber-400/30 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            🇲🇾 Premium Online Chess Coaching • Ages 5–17 Years
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-3">
            Malaysia Coaching Packages & Fees
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
            Learn from experienced FIDE Rated Coaches. Includes Student Portal Access, Weekly Tournaments, Assignments & Progress Analytics.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 bg-emerald-500/15 border border-emerald-400/30 text-emerald-200 px-4 py-2 rounded-xl text-xs font-bold">
            <Gift className="w-4 h-4 text-emerald-400" />
            <span>FREE Chess Assessment • Know your child&apos;s level &amp; get the right learning path!</span>
          </div>
        </div>
      </section>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-10 space-y-10">
        {/* ONE-TO-ONE PREMIUM COACHING PACKAGES */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <span className="p-2 rounded-xl bg-amber-100 text-amber-800">
                <Crown className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                  One-to-One Premium Coaching Packages
                </h3>
                <p className="text-xs text-slate-500">
                  100% Personalized Attention • Flexible Rescheduling • Valid for 3 Months
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200 self-start sm:self-auto">
              RM 0 Admission Fee
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ONE_TO_ONE_PACKAGES.map((pkg) => (
              <div
                key={pkg.name}
                className={`relative rounded-2xl p-5 border-2 flex flex-col justify-between transition-all hover:shadow-lg ${pkg.accent}`}
              >
                {pkg.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-sky-700 text-white text-[10px] font-black uppercase tracking-wider px-3 py-0.5 rounded-full shadow">
                    {pkg.badge}
                  </span>
                )}
                <div>
                  <div className="text-center pb-4 border-b border-slate-200/80">
                    <h4 className="text-base font-black text-slate-900 tracking-wide">{pkg.name}</h4>
                    <div className="text-xs font-bold text-slate-500 mt-1">{pkg.sessions} SESSIONS</div>
                    <div className="text-3xl font-black text-slate-900 mt-2">
                      RM {pkg.priceRM}
                    </div>
                    <div className="text-xs font-semibold text-sky-700 mt-0.5">{pkg.perSession}</div>
                  </div>

                  <ul className="mt-4 space-y-2 text-xs text-slate-700">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/admission?country=malaysia&type=ONE_ON_ONE&classes=${pkg.sessions}`}
                  className={`mt-6 w-full py-2.5 px-4 rounded-xl text-xs font-extrabold text-center transition-all flex items-center justify-center gap-1.5 shadow-sm ${pkg.btnClass}`}
                >
                  <span>Enroll & Pay RM {pkg.priceRM}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-600 font-medium">
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-sky-600" /> Flexible Rescheduling</span>
            <span className="flex items-center gap-1.5"><Laptop className="w-4 h-4 text-sky-600" /> Make-up Classes</span>
            <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-sky-600" /> Valid for 3 Months</span>
            <span className="flex items-center gap-1.5"><User className="w-4 h-4 text-sky-600" /> Ages 5–17 Years</span>
          </div>
        </section>

        {/* PREMIUM SMALL GROUP CHESS COACHING */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <span className="p-2 rounded-xl bg-sky-100 text-sky-800">
                <Users className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                  Premium Small Group Chess Coaching
                </h3>
                <p className="text-xs text-slate-500">
                  2–4 Students Per Batch • Interactive Learning • Friendly Competition
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200 self-start sm:self-auto">
              RM 0 Admission Fee
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {GROUP_PACKAGES.map((pkg) => (
              <div
                key={pkg.name}
                className="rounded-2xl p-5 border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-sky-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="text-center pb-4 border-b border-slate-200">
                    <h4 className="text-base font-black text-slate-900">{pkg.name}</h4>
                    <div className="text-xs font-bold text-slate-500 mt-1">{pkg.sessions} SESSIONS</div>
                    <div className="text-3xl font-black text-sky-800 mt-2">
                      RM {pkg.priceRM}
                    </div>
                    <div className="text-xs font-semibold text-slate-600 mt-0.5">{pkg.perSession}</div>
                  </div>

                  <ul className="mt-4 space-y-2 text-xs text-slate-700">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/admission?country=malaysia&type=GROUP&classes=${pkg.sessions}`}
                  className="mt-6 w-full py-2.5 px-4 rounded-xl text-xs font-extrabold text-center bg-slate-900 hover:bg-black text-white transition-all flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <span>Enroll & Pay RM {pkg.priceRM}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Zero Admission / Registration Fee for Malaysia Students.</span>
            </div>
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-600" />
              <span>Includes AIM Student Portal & Weekly Tournaments.</span>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>© {new Date().getFullYear()} AIM Chess Academy. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <Link href="/admission?country=malaysia" className="hover:text-sky-600">Malaysia Admission</Link>
            <Link href="/uae" className="hover:text-sky-600">UAE Fees</Link>
            <Link href="/payment" className="hover:text-sky-600">India Payments</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
