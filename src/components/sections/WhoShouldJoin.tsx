import { Container } from "@/components/Container";
import { Section } from "@/components/Section";

const AUDIENCES = [
  {
    title: "Tech Professionals",
    desc: "Enhance expertise, embrace new tech, drive innovation.",
  },
  {
    title: "Non-Tech Professionals",
    desc: "Adapt digitally and collaborate confidently in tech environments.",
  },
  {
    title: "Emerging Professionals",
    desc: "Develop powerful skills for rapid career growth.",
  },
  {
    title: "Senior Professionals",
    desc: "Strengthen leadership and improve strategic decisions.",
  },
];

export function WhoShouldJoin() {
  return (
    <Section id="who-should-join">
      <Container>
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Who should join?
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">
              Strategic Skill Enhancement
            </h2>
          </div>
          <div className="text-sm text-slate-600">
            Role-aligned pathways to help teams upskill effectively.
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {AUDIENCES.map((a) => (
            <div
              key={a.title}
              className="flex gap-4 rounded-lg border border-slate-200 bg-white p-6"
            >
              <div className="h-11 w-11 shrink-0 rounded-md bg-slate-100" />
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  {a.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{a.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
