"use client";

import { deleteUser } from "firebase/auth";
import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { getFirebaseAuth } from "@/lib/firebase";
import { CONTACT_EMAIL } from "@/lib/site";

export function DeleteAccount() {
  const { enabled, user, loading } = useAuth();
  const [confirm, setConfirm] = useState(false);
  const [status, setStatus] = useState<"idle" | "working" | "done" | "relogin" | "error">("idle");

  const contact = CONTACT_EMAIL ? (
    <>
      {" "}
      or email <a className="text-brand-600 underline" href={`mailto:${CONTACT_EMAIL}?subject=Delete my account`}>{CONTACT_EMAIL}</a> from
      the address you signed up with
    </>
  ) : null;

  if (status === "done")
    return <p className="mt-8 font-medium text-emerald-600">Your account has been deleted.</p>;
  if (!enabled)
    return <p className="mt-8 text-slate-600 dark:text-slate-400">This site does not use accounts right now, so there is nothing to delete.</p>;
  if (loading) return null;
  if (!user)
    return (
      <p className="mt-8 text-slate-600 dark:text-slate-400">
        <Link href="/login" className="text-brand-600 underline">Log in</Link> to delete your account{contact}.
      </p>
    );

  const run = async () => {
    const current = getFirebaseAuth()?.currentUser;
    if (!current) return;
    setStatus("working");
    try {
      await deleteUser(current);
      setStatus("done");
    } catch (e) {
      const code = (e as { code?: string }).code ?? "";
      setStatus(code.includes("requires-recent-login") ? "relogin" : "error");
    }
  };

  return (
    <div className="card mt-8 p-6">
      <p className="text-sm text-slate-600 dark:text-slate-400">
        Signed in as <span className="font-medium text-slate-900 dark:text-white">{user.email ?? user.displayName}</span>
      </p>
      <label className="mt-4 flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
        <input type="checkbox" className="mt-1" checked={confirm} onChange={(e) => setConfirm(e.target.checked)} />
        I understand this permanently deletes my account and cannot be undone.
      </label>
      <button
        type="button"
        disabled={!confirm || status === "working"}
        onClick={() => void run()}
        className="btn-primary mt-4 bg-red-600 hover:bg-red-700 disabled:opacity-50"
      >
        {status === "working" ? "Deleting…" : "Delete my account"}
      </button>
      {status === "relogin" && (
        <p className="mt-3 text-sm text-amber-600">
          For your security, please log out, log in again, and then delete your account.
        </p>
      )}
      {status === "error" && <p className="mt-3 text-sm text-red-600">Something went wrong. Please try again{contact}.</p>}
    </div>
  );
}
