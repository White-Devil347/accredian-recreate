import { Container } from "@/components/Container";
import { Section } from "@/components/Section";

const DOMAINS = [
  "Product & Innovation Hub",
  "Gen-AI Mastery",
  "Leadership Elevation",
  "Tech & Data Insights",
  "Operations Excellence",
  "Digital Enterprise",
  "Fintech Innovation Lab",
];

export function DomainExpertise() {
  return (
    <Section id="domains">
      <Container>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">
            Our Domain Expertise
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Specialized programs designed to fuel innovation
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DOMAINS.map((d) => (
            <div
              key={d}
              className="rounded-lg border border-slate-200 bg-white p-6"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-md bg-slate-100" aria-hidden />
                <h3 className="text-sm font-semibold text-slate-900">{d}</h3>
              </div>
              <p className="mt-3 text-sm text-slate-600">
                Build capability in {d.toLowerCase()} with role-aligned learning.
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
