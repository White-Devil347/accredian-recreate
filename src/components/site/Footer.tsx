import { Container } from "@/components/Container";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <Container className="py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 font-semibold">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded bg-slate-900 text-sm font-bold text-white">
                A
              </span>
              <span>Accredian</span>
            </div>
            <p className="mt-3 text-sm text-slate-600">
              Enterprise training solutions focused on measurable outcomes.
            </p>
            <div className="mt-4 flex gap-3 text-sm text-slate-600">
              <a href="#" className="hover:text-slate-900" aria-label="LinkedIn">
                LinkedIn
              </a>
              <a href="#" className="hover:text-slate-900" aria-label="Twitter">
                Twitter
              </a>
              <a href="#" className="hover:text-slate-900" aria-label="YouTube">
                YouTube
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">Accredian</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <a href="#edge" className="hover:text-slate-900">
                  Why Accredian
                </a>
              </li>
              <li>
                <a href="#domains" className="hover:text-slate-900">
                  Domain Expertise
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-slate-900">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">Contact Us</h3>
            <p className="mt-3 text-sm text-slate-600">
              Email us:{" "}
              <a
                href="mailto:enterprise@accredian.com"
                className="text-slate-900 underline underline-offset-4"
              >
                enterprise@accredian.com
              </a>
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Office Address: 4th Floor, 250, Phase IV, Udyog Vihar, Sector 18,
              Gurugram, Haryana
            </p>
            <a
              href="#contact"
              className="mt-4 inline-flex rounded-md bg-slate-900 px-3 py-2 text-sm font-medium text-white hover:bg-slate-800"
            >
              Speak with our Advisor
            </a>
          </div>
        </div>

        <p className="mt-10 text-xs text-slate-500">
          © {new Date().getFullYear()} Accredian. All Rights Reserved.
        </p>
      </Container>
    </footer>
  );
}
