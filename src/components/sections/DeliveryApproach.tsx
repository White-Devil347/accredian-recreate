import { Container } from "@/components/Container";
import { Section } from "@/components/Section";

const STEPS = [
  {
    step: "1",
    title: "Skill Gap Analysis",
    desc: "Assess team skill gaps and developmental needs.",
  },
  {
    step: "2",
    title: "Customized Training Plan",
    desc: "Create a tailored roadmap aligned with organizational goals.",
  },
  {
    step: "3",
    title: "Flexible Program Delivery",
    desc: "Deliver adaptable programs aligned with industry and org needs.",
  },
];

export function DeliveryApproach() {
  return (
    <Section id="delivery">
      <Container>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">
            How We Deliver Results That Matter
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            A structured three-step approach to skill development
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {STEPS.map((s) => (
            <div
              key={s.step}
              className="rounded-lg border border-slate-200 bg-white p-6"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded bg-slate-900 text-sm font-semibold text-white">
                  {s.step}
                </div>
                <h3 className="text-sm font-semibold text-slate-900">
                  {s.title}
                </h3>
              </div>
              <p className="mt-3 text-sm text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
