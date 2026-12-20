import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/ui/Footer";
import { Navbar } from "@/components/ui/Navbar";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata = {
  title: "Privacy Policy",
  description: "How Meta Ads AI Analyzer handles your uploaded reports and personal data.",
  alternates: { canonical: "/privacy" },
};

const UPDATED = "December 20, 2026";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="text-xl font-semibold text-slate-900 dark:text-white">{title}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="container max-w-3xl py-16 text-slate-600 dark:text-slate-400">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Privacy Policy</h1>
        <p className="mt-2 text-sm">Last updated: {UPDATED}</p>
        <p className="mt-6">
          {SITE_NAME} (&quot;we&quot;) is a free tool that analyzes advertising reports you export from Meta Ads Manager. This
          policy explains what data the website and the Android app collect, how it is used, and the choices you have.
        </p>

        <Section title="Data you give us">
          <p>
            <strong>Ad reports you upload.</strong> When you upload a CSV or Excel file, it is sent over an encrypted connection to
            our server so it can be read and analyzed. The file is processed in memory and is not stored on our servers. The
            resulting report is saved only on your own device, in your browser&apos;s local storage.
          </p>
          <p>
            <strong>AI analysis and chat.</strong> To write the AI audit and answer chat questions, a summary of your report&apos;s
            numbers (for example campaign names, spend and results) and your questions are sent to our AI provider, which
            processes them to return an answer. We do not use your data to train AI models.
          </p>
          <p>
            <strong>Account (if you sign up).</strong> If sign-in is enabled, we use Google Firebase Authentication. We receive
            your email address, your name (if you sign in with Google) and an account id.
          </p>
          <p>
            <strong>Voice chat.</strong> Voice input and spoken answers use your device&apos;s built-in speech features. We do not
            record or store audio.
          </p>
        </Section>

        <Section title="How we use data">
          <p>
            Only to provide the service: to read your report, create the dashboard and AI audit, answer your questions, keep
            you signed in, and prevent abuse. We do not sell your data, show third-party ads, or share it for advertising.
          </p>
        </Section>

        <Section title="Service providers">
          <p>
            We rely on these providers, who process data on our behalf: Vercel (website hosting), Google Firebase (sign-in), and
            our AI model provider (Google Gemini or Anthropic Claude). Their own privacy policies also apply.
          </p>
        </Section>

        <Section title="Retention and deletion">
          <p>
            Uploaded files are discarded as soon as the analysis is finished. Saved reports stay on your device until you
            delete them in My reports or clear the app&apos;s or browser&apos;s data. You can delete your account at any time on
            the <Link href="/delete-account" className="text-brand-600 underline">Delete account</Link> page, which removes your
            sign-in and profile.
          </p>
        </Section>

        <Section title="Security">
          <p>All data is sent over HTTPS. Access to our systems is limited to what is needed to run the service.</p>
        </Section>

        <Section title="Children">
          <p>The service is meant for businesses and is not directed at children under 13. We do not knowingly collect their data.</p>
        </Section>

        <Section title="Not affiliated with Meta">
          <p>{SITE_NAME} is an independent tool and is not affiliated with, endorsed by or sponsored by Meta Platforms, Inc.</p>
        </Section>

        <Section title="Changes and contact">
          <p>We may update this policy and will change the date above when we do.</p>
          <p>
            Questions or requests:{" "}
            {CONTACT_EMAIL ? (
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-brand-600 underline">
                {CONTACT_EMAIL}
              </a>
            ) : (
              "use the contact details on our home page"
            )}
            .
          </p>
        </Section>
      </main>
      <Footer />
    </>
  );
}
