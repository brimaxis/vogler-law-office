import {
  HiArrowRight,
  HiDocumentText,
  HiExclamationCircle,
  HiGlobeAlt,
  HiOutlineScale,
  HiShieldCheck,
} from "react-icons/hi";
import { Link } from "react-router-dom";

import Footer from "../../components/layout/Footer/Footer";

const disclaimerSections = [
  {
    title: "1. General Information Only",
    paragraphs: [
      "The information provided on this website is for general informational and educational purposes only. It is not intended to provide legal advice and should not be relied upon as a substitute for advice from a qualified attorney.",
      "Laws and legal procedures may change, and the application of the law depends on the specific facts and circumstances of each matter.",
    ],
  },
  {
    title: "2. No Attorney-Client Relationship",
    paragraphs: [
      "Accessing this website, reviewing its content, submitting a website form, sending an email or communicating with Vogler Law Offices, PC through this website does not create an attorney-client relationship.",
      "An attorney-client relationship is established only after the firm confirms acceptance of a legal matter and the client and firm complete any required engagement agreement.",
    ],
  },
  {
    title: "3. Do Not Send Confidential Information",
    paragraphs: [
      "Do not submit confidential, sensitive or privileged information through this website unless the firm has specifically instructed you to do so.",
      "Information sent before an attorney-client relationship is established may not be protected by attorney-client privilege or confidentiality obligations.",
    ],
  },
  {
    title: "4. No Guarantee of Results",
    paragraphs: [
      "Past results, case outcomes, testimonials, descriptions of experience and examples of legal matters do not guarantee or predict a similar result in any future matter.",
      "Every legal matter is different, and outcomes depend on the facts, applicable law, evidence, courts, agencies, opposing parties and other circumstances beyond the firm’s control.",
    ],
  },
  {
    title: "5. Accuracy and Completeness",
    paragraphs: [
      "Vogler Law Offices, PC makes reasonable efforts to provide accurate and useful information, but the firm does not guarantee that all website content is complete, current, error-free or applicable to every situation.",
      "The firm may update, revise or remove website content at any time without prior notice.",
    ],
  },
  {
    title: "6. Jurisdiction and Geographic Scope",
    paragraphs: [
      "Attorney licensing, admissions and the availability of legal services depend on the jurisdiction and nature of the matter.",
      "Nothing on this website should be interpreted as an offer to provide legal services in a jurisdiction where the firm or its attorneys are not authorized to practice or where doing so would violate applicable professional rules.",
    ],
  },
  {
    title: "7. Third-Party Websites and Resources",
    paragraphs: [
      "This website may include links to government agencies, courts, professional organizations and other third-party websites for convenience and general information.",
      "Vogler Law Offices, PC does not control, endorse or guarantee the accuracy, security, availability, privacy practices or content of external websites.",
    ],
  },
  {
    title: "8. Forms, Email and Electronic Communications",
    paragraphs: [
      "Website forms, email and other electronic communications may be delayed, intercepted, misdirected, incomplete or unsuccessful.",
      "Do not rely on a website submission or email for urgent deadlines, court appearances, filing requirements or emergency legal matters. Contact the office directly and confirm receipt when timing is important.",
    ],
  },
  {
    title: "9. Document Uploads",
    paragraphs: [
      "Documents uploaded through the website are submitted at the sender’s risk and may be subject to file-size, format, transmission and third-party processing limitations.",
      "Do not upload original documents, highly sensitive identification records, financial account information or privileged materials unless specifically requested by the firm.",
    ],
  },
  {
    title: "10. Testimonials and Reviews",
    paragraphs: [
      "Testimonials and reviews reflect the experiences and opinions of individual clients. They are not a promise, warranty or guarantee of any particular result.",
      "The facts and legal circumstances of each client matter are unique.",
    ],
  },
  {
    title: "11. Limitation of Responsibility",
    paragraphs: [
      "To the fullest extent permitted by law, Vogler Law Offices, PC is not responsible for losses, damages, decisions or actions resulting from reliance on general website information, unavailable content, external links or electronic transmission issues.",
    ],
  },
  {
    title: "12. Changes to This Disclaimer",
    paragraphs: [
      "Vogler Law Offices, PC may revise this Legal Disclaimer from time to time. Updated terms will be posted on this page with a revised effective date.",
    ],
  },
];

const principles = [
  {
    title: "Information, Not Advice",
    description:
      "Website content provides general information and does not replace advice about your specific legal situation.",
    icon: HiDocumentText,
  },
  {
    title: "No Automatic Representation",
    description:
      "Using this website or submitting a form does not create an attorney-client relationship.",
    icon: HiOutlineScale,
  },
  {
    title: "Protect Confidential Information",
    description:
      "Do not send sensitive or privileged information before the firm confirms representation.",
    icon: HiShieldCheck,
  },
  {
    title: "No Guaranteed Outcome",
    description:
      "Every matter is different, and no website content or prior result guarantees a future outcome.",
    icon: HiExclamationCircle,
  },
];

export default function LegalDisclaimerPage() {
  return (
    <>
      <main>
        <section className="relative overflow-hidden bg-[#061d34]">
          <div
            className="absolute inset-0 opacity-[0.06]"
            aria-hidden="true"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          <div className="relative mx-auto w-full max-w-[1500px] px-6 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28 xl:px-12">
            <div className="flex h-16 w-16 items-center justify-center bg-[#d39a3c] text-[32px] text-[#061d34]">
              <HiOutlineScale aria-hidden="true" />
            </div>

            <p className="mt-7 text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
              Website Policies
            </p>

            <h1 className="mt-5 max-w-[900px] font-serif text-[48px] leading-[1.05] tracking-[-0.025em] text-white sm:text-[60px] lg:text-[70px]">
              Legal Disclaimer
            </h1>

            <div
              className="mt-7 h-[3px] w-20 bg-[#d39a3c]"
              aria-hidden="true"
            />

            <p className="mt-8 max-w-[840px] text-[18px] leading-8 text-white/80">
              Please review the following important information about the use
              of this website and communications with Vogler Law Offices, PC.
            </p>
          </div>
        </section>

        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto w-full max-w-[1500px] px-6 sm:px-8 lg:px-10 xl:px-12">
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {principles.map((principle) => {
                const Icon = principle.icon;

                return (
                  <article
                    key={principle.title}
                    className="border border-[#ded8ce] bg-[#f7f5f1] px-7 py-8"
                  >
                    <div className="flex h-14 w-14 items-center justify-center bg-[#061d34] text-[27px] text-[#d39a3c]">
                      <Icon aria-hidden="true" />
                    </div>

                    <h2 className="mt-6 font-serif text-[25px] leading-tight text-[#061d34]">
                      {principle.title}
                    </h2>

                    <p className="mt-4 text-[14px] leading-7 text-[#66717c]">
                      {principle.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-[#f7f5f1] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto grid w-full max-w-[1400px] gap-10 px-6 sm:px-8 lg:grid-cols-[0.72fr_1.28fr] lg:px-10 xl:px-12">
            <aside className="self-start lg:sticky lg:top-8">
              <div className="border border-[#ded8ce] bg-white px-7 py-8">
                <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#d39a3c]">
                  Effective Date
                </p>

                <p className="mt-3 font-serif text-[25px] text-[#061d34]">
                  July 2026
                </p>

                <div className="my-7 h-px bg-[#e2ddd4]" />

                <h2 className="font-serif text-[29px] leading-tight text-[#061d34]">
                  Contact Information
                </h2>

                <address className="mt-5 not-italic text-[15px] leading-8 text-[#66717c]">
                  Vogler Law Offices, PC
                  <br />
                  5320 E 2nd St Ste 10
                  <br />
                  Long Beach, CA 90803
                </address>

                <a
                  href="tel:+15628372021"
                  className="mt-5 block text-[15px] font-semibold text-[#061d34] transition-colors hover:text-[#d39a3c]"
                >
                  +1 562-837-2021
                </a>

                <a
                  href="mailto:admin@voglerlawoffices.com"
                  className="mt-3 block break-all text-[15px] font-semibold text-[#061d34] transition-colors hover:text-[#d39a3c]"
                >
                  admin@voglerlawoffices.com
                </a>

                <Link
                  to="/contact"
                  className="mt-8 inline-flex min-h-[50px] w-full items-center justify-center gap-3 bg-[#061d34] px-6 text-[12px] font-bold uppercase tracking-[0.07em] text-white transition-colors hover:bg-[#d39a3c] hover:text-[#061d34]"
                >
                  Contact the Firm

                  <HiArrowRight aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-6 border-l-4 border-[#d39a3c] bg-[#061d34] px-6 py-6">
                <HiGlobeAlt
                  className="text-[28px] text-[#d39a3c]"
                  aria-hidden="true"
                />

                <p className="mt-4 text-[14px] leading-7 text-white/75">
                  Legal services and attorney availability depend on the
                  jurisdiction, subject matter and circumstances of each
                  inquiry.
                </p>
              </div>
            </aside>

            <article className="border border-[#ded8ce] bg-white px-6 py-9 sm:px-10 sm:py-12 lg:px-12">
              <div className="border-l-4 border-[#d39a3c] bg-[#f7f5f1] px-6 py-6">
                <p className="text-[15px] leading-8 text-[#455361]">
                  By using this website, you acknowledge that its content is
                  general information only and that no attorney-client
                  relationship is created unless the firm formally accepts
                  your matter.
                </p>
              </div>

              <div className="mt-10 space-y-10">
                {disclaimerSections.map((section) => (
                  <section key={section.title}>
                    <h2 className="font-serif text-[29px] leading-tight text-[#061d34] sm:text-[32px]">
                      {section.title}
                    </h2>

                    <div className="mt-5 space-y-5">
                      {section.paragraphs.map((paragraph) => (
                        <p
                          key={paragraph}
                          className="text-[15px] leading-8 text-[#66717c]"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>

              <div className="mt-12 border-t border-[#ded8ce] pt-8">
                <p className="text-[14px] leading-7 text-[#66717c]">
                  Questions regarding this Legal Disclaimer may be sent to{" "}
                  <a
                    href="mailto:admin@voglerlawoffices.com"
                    className="font-semibold text-[#061d34] underline decoration-[#d39a3c] underline-offset-4"
                  >
                    admin@voglerlawoffices.com
                  </a>
                  .
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#061d34]">
          <div className="relative mx-auto flex w-full max-w-[1500px] flex-col items-center px-6 py-20 text-center sm:px-8 sm:py-24 lg:px-10 xl:px-12">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
              Need Legal Guidance?
            </p>

            <h2 className="mt-5 max-w-[900px] font-serif text-[42px] leading-[1.12] tracking-[-0.02em] text-white sm:text-[52px]">
              Discuss Your Specific Situation With the Firm
            </h2>

            <p className="mt-7 max-w-[740px] text-[17px] leading-8 text-white/75">
              General website information cannot replace advice based on the
              facts and circumstances of your legal matter.
            </p>

            <Link
              to="/contact"
              className="mt-9 inline-flex min-h-[54px] items-center justify-center gap-4 bg-[#d39a3c] px-9 text-[13px] font-bold uppercase tracking-[0.06em] text-[#061d34] transition-colors duration-200 hover:bg-white"
            >
              Schedule a Consultation

              <HiArrowRight
                className="text-lg"
                aria-hidden="true"
              />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}