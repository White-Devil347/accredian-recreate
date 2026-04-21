import { Container } from "@/components/Container";
import { Section } from "@/components/Section";

export function Edge() {
  return (
    <Section id="edge">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              The Accredian Edge
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Key aspects of our strategic training
            </p>

            <div className="mt-6 grid gap-3">
              <div className="rounded-lg border border-slate-200 bg-white p-5">
                <div className="text-sm font-semibold text-slate-900">
                  Outcome-focused learning
                </div>
                <p className="mt-1 text-sm text-slate-600">
                  Programs designed to drive measurable performance improvement.
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-5">
                <div className="text-sm font-semibold text-slate-900">
                  Expert-led delivery
                </div>
                <p className="mt-1 text-sm text-slate-600">
                  Learn from practitioners with deep, current industry insight.
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-5">
                <div className="text-sm font-semibold text-slate-900">
                  Customization at scale
                </div>
                <p className="mt-1 text-sm text-slate-600">
                  Tailored pathways aligned with role, level, and business goals.
                </p>
              </div>
            </div>
          </div>

          <div>
            <div className="aspect-[4/3] w-full rounded-xl border border-slate-200 bg-gradient-to-br from-slate-50 to-slate-100" />
          </div>
        </div>
      </Container>
    </Section>
  );
}
