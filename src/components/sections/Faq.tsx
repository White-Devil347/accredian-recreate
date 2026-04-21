"use client";

import { useMemo, useState } from "react";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";

type FaqItem = { q: string; a: string };
type Category = { key: string; label: string; items: FaqItem[] };

function AccordionItem({ item }: { item: FaqItem }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-lg border border-slate-200 bg-white">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span className="text-sm font-semibold text-slate-900">{item.q}</span>
        <span className="text-slate-500">{open ? "−" : "+"}</span>
      </button>
      {open ? (
        <div className="px-4 pb-4 text-sm text-slate-600">{item.a}</div>
      ) : null}
    </div>
  );
}

export function Faq() {
  const categories = useMemo<Category[]>(
    () => [
      {
        key: "course",
        label: "About the Course",
        items: [
          {
            q: "What types of corporate training programs does Accredian offer?",
            a: "We offer role- and outcome-aligned programs across leadership, tech, product, data, and operations—customized to your enterprise context.",
          },
          {
            q: "What domain specializations are available?",
            a: "Programs span product, Gen-AI, leadership, tech & data, operations, digital enterprise, and fintech.",
          },
        ],
      },
      {
        key: "delivery",
        label: "About the Delivery",
        items: [
          {
            q: "How are programs customized for teams?",
            a: "We start with a skill-gap assessment, align to outcomes, then tailor content, cadence, and assessments to match roles and levels.",
          },
          {
            q: "Can training be delivered remotely or onsite?",
            a: "Yes—delivery can be remote, onsite, or hybrid depending on your team’s needs.",
          },
        ],
      },
      {
        key: "misc",
        label: "Miscellaneous",
        items: [
          {
            q: "Do you provide completion certificates?",
            a: "Yes—where applicable, we provide completion credentials based on program requirements.",
          },
          {
            q: "How do we get started?",
            a: "Share your goals via the enquiry form and we’ll schedule a short discovery call.",
          },
        ],
      },
    ],
    [],
  );

  const [active, setActive] = useState(categories[0]?.key ?? "course");
  const current = categories.find((c) => c.key === active) ?? categories[0];

  return (
    <Section id="faq" className="bg-slate-50">
      <Container>
        <div className="flex flex-col gap-8">
          <div className="flex items-end justify-between gap-6">
            <h2 className="text-2xl font-semibold tracking-tight">
              Frequently Asked Questions
            </h2>
            <a
              href="#contact"
              className="hidden rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800 sm:inline-flex"
            >
              Enquire Now
            </a>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white">
            <div className="flex flex-col gap-2 border-b border-slate-200 p-3 sm:flex-row sm:items-center">
              {categories.map((c) => {
                const isActive = c.key === active;
                return (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => setActive(c.key)}
                    className={[
                      "rounded-md px-3 py-2 text-left text-sm",
                      isActive
                        ? "bg-slate-900 text-white"
                        : "text-slate-700 hover:bg-slate-50",
                    ].join(" ")}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>

            <div className="grid gap-3 p-4">
              {current.items.map((item) => (
                <AccordionItem key={item.q} item={item} />
              ))}
            </div>
          </div>

          <a
            href="#contact"
            className="inline-flex w-full justify-center rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800 sm:hidden"
          >
            Enquire Now
          </a>
        </div>
      </Container>
    </Section>
  );
}
