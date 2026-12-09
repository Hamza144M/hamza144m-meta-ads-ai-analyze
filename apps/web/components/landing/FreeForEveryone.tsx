import { Check, Sparkles, Upload } from "lucide-react";
import Link from "next/link";

const INCLUDED = [
  "Unlimited audits",
  "Full dashboard & KPI scorecard",
  "AI analysis & 30-day action plan",
  "Unlimited Ask AI chat, with voice",
  "Compare ads, ad sets and campaigns",
  "PDF, Excel & Word exports",
  "Every world currency",
  "No card, no trial, no catch",
];

/** Replaces the old pricing section: everything is free for everyone. */
export function FreeForEveryone() {
  return (
    <section id="pricing" aria-labelledby="free-title" className="scroll-mt-20 bg-white py-20 sm:py-28 dark:bg-slate-950/60">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Pricing</span>
          <h2 id="free-title" className="section-title mt-4">
            Free for everyone. Every feature.
          </h2>
          <p className="section-sub">No paid plans and no daily limits. Upload as many reports as you like.</p>
        </div>
        <div className="card relative mx-auto mt-14 max-w-3xl border-brand-500 p-8 ring-2 ring-brand-500 sm:p-10 dark:border-brand-400 dark:ring-brand-400">
          <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white">
            <Sparkles className="h-3.5 w-3.5" /> All features included
          </span>
          <div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:items-end sm:justify-center">
            <span className="text-5xl font-extrabold text-slate-900 dark:text-white">$0</span>
            <span className="pb-1 text-sm text-slate-500">forever</span>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {INCLUDED.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" /> {f}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex justify-center">
            <Link href="/upload" className="btn-primary h-11 px-6">
              <Upload className="h-4 w-4" /> Upload your report free
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
