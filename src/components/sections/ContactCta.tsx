import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { LeadForm } from "@/components/LeadForm";

export function ContactCta() {
  return (
    <Section id="contact" className="bg-slate-50">
      <Container>
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Want to Learn More About Our Training Solutions?
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Get expert guidance for your team’s success.
            </p>

            <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6">
              <LeadForm />
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h3 className="text-sm font-semibold text-slate-900">What happens next</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li className="flex gap-2">
                <span className="text-slate-900">1.</span>
                We review your enquiry and goals.
              </li>
              <li className="flex gap-2">
                <span className="text-slate-900">2.</span>
                An advisor schedules a short discovery call.
              </li>
              <li className="flex gap-2">
                <span className="text-slate-900">3.</span>
                We propose a tailored training roadmap.
              </li>
            </ul>
            <p className="mt-6 text-xs text-slate-500">
              Email: enterprise@accredian.com
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
