import { Footer } from "@/components/ui/Footer";
import { Navbar } from "@/components/ui/Navbar";
import { DeleteAccount } from "./DeleteAccount";

export const metadata = {
  title: "Delete your account",
  description: "Permanently delete your Meta Ads AI Analyzer account and the data linked to it.",
  alternates: { canonical: "/delete-account" },
};

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="container max-w-2xl py-16">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Delete your account</h1>
        <div className="mt-6 space-y-4 text-slate-600 dark:text-slate-400">
          <p>
            You can delete your Meta Ads AI Analyzer account at any time, on the website or in the Android app. Deleting it
            permanently removes your sign-in (email address, name and account id) and the profile linked to it.
          </p>
          <p>
            Reports you analyzed are saved only on your own device, in your browser. They are removed when you delete them
            from My reports or clear the app&apos;s data. We do not keep copies of your uploaded files.
          </p>
        </div>
        <DeleteAccount />
      </main>
      <Footer />
    </>
  );
}
