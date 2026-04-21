import { Container } from "@/components/Container";
import { Section } from "@/components/Section";

export function Hero() {
  return (
    <Section id="home" className="pt-10 sm:pt-14">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h1 className="text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Next-Gen Expertise for Your Enterprise
            </h1>
            <p className="mt-4 max-w-xl text-pretty text-base text-slate-600 sm:text-lg">
              Cultivate high-performance teams through expert learning.
            </p>

            <ul className="mt-6 grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
              <li className="flex items-center gap-2">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-slate-100 text-slate-900">
                  ✓
                </span>
                Tailored Solutions
              </li>
              <li className="flex items-center gap-2">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-slate-100 text-slate-900">
                  ✓
                </span>
                Industry Insights
              </li>
              <li className="flex items-center gap-2">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-slate-100 text-slate-900">
                  ✓
                </span>
                Expert Guidance
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-md bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
              >
                Enquire Now
              </a>
              <a
                href="#delivery"
                className="inline-flex items-center justify-center rounded-md border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                How it works
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] w-full rounded-xl border border-slate-200 bg-gradient-to-br from-slate-50 to-slate-100" />
            <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-slate-200" />
          </div>
        </div>
      </Container>
    </Section>
  );
}
