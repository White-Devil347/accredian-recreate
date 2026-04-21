import { Container } from "@/components/Container";
import { Section } from "@/components/Section";

const STATS = [
  {
    value: "10K+",
    label: "Professionals trained for exceptional career success",
  },
  { value: "200+", label: "Sessions delivered with learning excellence" },
  { value: "5K+", label: "Active learners engaged in dynamic courses" },
];

export function TrackRecord() {
  return (
    <Section id="track-record">
      <Container>
        <div className="flex flex-col gap-8">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Our Track Record
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              The numbers behind our success
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {STATS.map((s) => (
              <div
                key={s.value}
                className="rounded-lg border border-slate-200 bg-white p-6"
              >
                <div className="text-3xl font-semibold text-slate-900">
                  {s.value}
                </div>
                <p className="mt-2 text-sm text-slate-600">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
