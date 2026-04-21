"use client";

import { useMemo, useState } from "react";

type LeadPayload = {
  name: string;
  email: string;
  company: string;
  phone?: string;
  message?: string;
};

type Status =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

export function LeadForm() {
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const [form, setForm] = useState<LeadPayload>({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
  });

  const canSubmit = useMemo(() => {
    return (
      form.name.trim().length > 1 &&
      form.email.trim().includes("@") &&
      form.company.trim().length > 1
    );
  }, [form.company, form.email, form.name]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!canSubmit) return;
    setStatus({ type: "submitting" });

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          company: form.company,
          phone: form.phone || undefined,
          message: form.message || undefined,
        }),
      });

      const data = (await res.json()) as { ok: boolean; message?: string };
      if (!res.ok || !data.ok) {
        throw new Error(data.message || "Failed to submit enquiry");
      }

      setStatus({ type: "success", message: "Thanks! We’ll reach out soon." });
      setForm({ name: "", email: "", company: "", phone: "", message: "" });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Something went wrong";
      setStatus({ type: "error", message: msg });
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1 text-sm">
          <span className="font-medium text-slate-700">Full name</span>
          <input
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            className="h-10 rounded-md border border-slate-200 px-3 text-slate-900 outline-none focus:border-slate-400"
            placeholder="Jane Doe"
            required
          />
        </label>
        <label className="grid gap-1 text-sm">
          <span className="font-medium text-slate-700">Work email</span>
          <input
            value={form.email}
            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            className="h-10 rounded-md border border-slate-200 px-3 text-slate-900 outline-none focus:border-slate-400"
            placeholder="jane@company.com"
            type="email"
            required
          />
        </label>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1 text-sm">
          <span className="font-medium text-slate-700">Company</span>
          <input
            value={form.company}
            onChange={(e) =>
              setForm((p) => ({ ...p, company: e.target.value }))
            }
            className="h-10 rounded-md border border-slate-200 px-3 text-slate-900 outline-none focus:border-slate-400"
            placeholder="Acme Inc"
            required
          />
        </label>
        <label className="grid gap-1 text-sm">
          <span className="font-medium text-slate-700">Phone (optional)</span>
          <input
            value={form.phone}
            onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
            className="h-10 rounded-md border border-slate-200 px-3 text-slate-900 outline-none focus:border-slate-400"
            placeholder="+91 98765 43210"
          />
        </label>
      </div>

      <label className="grid gap-1 text-sm">
        <span className="font-medium text-slate-700">Message (optional)</span>
        <textarea
          value={form.message}
          onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
          className="min-h-24 rounded-md border border-slate-200 px-3 py-2 text-slate-900 outline-none focus:border-slate-400"
          placeholder="Tell us what you’re looking to achieve…"
        />
      </label>

      <button
        type="submit"
        disabled={!canSubmit || status.type === "submitting"}
        className="inline-flex h-11 items-center justify-center rounded-md bg-slate-900 px-4 text-sm font-medium text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status.type === "submitting" ? "Submitting…" : "Submit enquiry"}
      </button>

      {status.type === "success" ? (
        <p className="text-sm text-emerald-700">{status.message}</p>
      ) : null}
      {status.type === "error" ? (
        <p className="text-sm text-rose-700">{status.message}</p>
      ) : null}
      {status.type === "idle" ? (
        <p className="text-xs text-slate-500">
          This demo stores enquiries in memory via a mock API route.
        </p>
      ) : null}
    </form>
  );
}
