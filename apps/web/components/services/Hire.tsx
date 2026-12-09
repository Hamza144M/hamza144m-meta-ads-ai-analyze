import { ClipboardList, Mail, MessageCircle, Rocket, Search, Wrench, type LucideIcon } from "lucide-react";
import { HIRE_CONTACT, HIRE_ENABLED } from "@/lib/site";
import { cn } from "@/lib/utils";

const DEFAULT_MESSAGE = "Hi! I used Meta Ads AI Analyzer and I'd like help with my Facebook & Instagram ads.";

const SERVICES: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: Search, title: "Expert ad account audit", body: "A human review of your account on top of the AI report, with a clear fix list for your business." },
  { icon: Wrench, title: "Fix and set up campaigns", body: "Restructure campaigns, audiences, pixel and conversion tracking so Meta optimizes for real sales." },
  { icon: Rocket, title: "Full ads management", body: "Monthly management: creative testing, budget scaling and weekly reporting, so you can focus on your business." },
];

/** WhatsApp, email and form buttons for whichever contacts are set. */
function ContactButtons({ message = DEFAULT_MESSAGE, center }: { message?: string; center?: boolean }) {
  const { whatsapp, email, formUrl } = HIRE_CONTACT;
  const buttons: { href: string; label: string; icon: LucideIcon; external: boolean }[] = [];
  if (whatsapp) buttons.push({ href: `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`, label: "Chat on WhatsApp", icon: MessageCircle, external: true });
  if (formUrl) buttons.push({ href: formUrl, label: "Book a free consultation", icon: ClipboardList, external: true });
  if (email)
    buttons.push({
      href: `mailto:${email}?subject=${encodeURIComponent("Help with my Meta ads")}&body=${encodeURIComponent(message)}`,
      label: "Email me",
      icon: Mail,
      external: false,
    });
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row sm:flex-wrap", center && "sm:justify-center")}>
      {buttons.map((b, i) => (
        <a
          key={b.label}
          href={b.href}
          {...(b.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className={cn("h-11 px-5", i === 0 ? "btn-primary" : "btn-secondary")}
        >
          <b.icon className="h-4 w-4" /> {b.label}
        </a>
      ))}
    </div>
  );
}

/** Landing-page section offering done-for-you Meta Ads services. */
export function HireSection() {
  if (!HIRE_ENABLED) return null;
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-20 py-20 sm:py-28">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Done-for-you services</span>
          <h2 id="services-title" className="section-title mt-4">
            Need help fixing your ads?
          </h2>
          <p className="section-sub">The tool tells you what&apos;s wrong. If you&apos;d rather have an expert fix it, I can do it for you.</p>
        </div>
        <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
          {SERVICES.map((s) => (
            <div key={s.title} className="card p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-400/10 dark:text-brand-400">
                <s.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{s.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <ContactButtons center />
        </div>
      </div>
    </section>
  );
}

/** Compact call-to-action shown under the AI analysis and action plan. */
export function HireBanner() {
  if (!HIRE_ENABLED) return null;
  return (
    <div className="card mt-6 flex flex-col gap-5 border-brand-200 bg-brand-50/60 p-6 lg:flex-row lg:items-center lg:justify-between dark:border-brand-400/20 dark:bg-brand-400/5">
      <div className="max-w-xl">
        <p className="font-semibold text-slate-900 dark:text-white">Want an expert to fix these for you?</p>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          I can audit your ad account, fix the problems in this report and manage your Meta ads so they scale.
        </p>
      </div>
      <ContactButtons message="Hi! I just analyzed my Meta Ads report with Meta Ads AI Analyzer and I'd like help fixing my ads." />
    </div>
  );
}
