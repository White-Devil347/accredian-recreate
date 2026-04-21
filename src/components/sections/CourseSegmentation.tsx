import { Container } from "@/components/Container";
import { Section } from "@/components/Section";

const SEGMENTS = [
  {
    title: "Program Specific",
    desc: "Certificate, Executive, Post Graduate Certificate",
  },
  {
    title: "Industry Specific",
    desc: "IT, Healthcare, Retail, Finance, Education, Manufacturing",
  },
  {
    title: "Topic Specific",
    desc: "Machine Learning, Design, Analytics, Cybersecurity, Cloud",
  },
  {
    title: "Level Specific",
    desc: "Senior Leadership, Mid-Career Professionals, Freshers",
  },
];

export function CourseSegmentation() {
  return (
    <Section id="segmentation" className="bg-slate-50">
      <Container>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">
            Tailored Course Segmentation
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Explore custom-fit courses for every professional focus
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SEGMENTS.map((s) => (
            <div
              key={s.title}
              className="rounded-lg border border-slate-200 bg-white p-6"
            >
              <div className="h-10 w-10 rounded-md bg-slate-100" aria-hidden />
              <h3 className="mt-3 text-sm font-semibold text-slate-900">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
