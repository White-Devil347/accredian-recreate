import { Container } from "@/components/Container";
import { Section } from "@/components/Section";

export function CatFramework() {
  return (
    <Section id="framework" className="bg-slate-50">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              The CAT Framework
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Our proven approach to learning excellence
            </p>

            <div className="mt-6 space-y-4">
              <div className="rounded-lg border border-slate-200 bg-white p-5">
                <div className="text-sm font-semibold">C — Consult</div>
                <p className="mt-1 text-sm text-slate-600">
                  Understand your business context and capability needs.
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-5">
                <div className="text-sm font-semibold">A — Align</div>
                <p className="mt-1 text-sm text-slate-600">
                  Align outcomes, roles, and curriculum to your objectives.
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-5">
                <div className="text-sm font-semibold">T — Transform</div>
                <p className="mt-1 text-sm text-slate-600">
                  Deliver and measure impact through structured learning.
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
