import { Container } from "@/components/Container";
import { Section } from "@/components/Section";

const PARTNERS = [
  "ADP",
  "Bayer",
  "Reliance",
  "Tech Partner",
  "Healthcare Partner",
  "Retail Partner",
];

export function Partnerships() {
  return (
    <Section id="partners" className="bg-slate-50">
      <Container>
        <div className="flex flex-col gap-8">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Our Proven Partnerships
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Successful collaborations with the industry’s best
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {PARTNERS.map((p) => (
              <div
                key={p}
                className="flex h-12 items-center justify-center rounded-md border border-slate-200 bg-white text-sm font-medium text-slate-700"
              >
                {p}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
