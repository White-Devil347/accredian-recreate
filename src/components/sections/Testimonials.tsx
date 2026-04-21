import { Container } from "@/components/Container";
import { Section } from "@/components/Section";

const TESTIMONIALS = [
  {
    org: "ADP",
    quote:
      "We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with dedication and expertise throughout the process.",
  },
  {
    org: "Bayer",
    quote:
      "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded.",
  },
  {
    org: "Reliance",
    quote:
      "Choosing Accredian for the learning & development of our employees was beneficial. The value derived from the course is immense and the support team is always there to help.",
  },
];

export function Testimonials() {
  return (
    <Section id="testimonials">
      <Container>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">
            Testimonials from Our Partners
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            What our clients are saying
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.org}
              className="rounded-lg border border-slate-200 bg-white p-6"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-slate-100 text-sm font-semibold text-slate-700">
                  {t.org.slice(0, 2)}
                </div>
                <figcaption className="text-sm font-semibold text-slate-900">
                  {t.org}
                </figcaption>
              </div>
              <blockquote className="mt-4 text-sm text-slate-600">
                “{t.quote}”
              </blockquote>
            </figure>
          ))}
        </div>
      </Container>
    </Section>
  );
}
