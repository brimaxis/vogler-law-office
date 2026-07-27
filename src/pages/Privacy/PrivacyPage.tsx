import { HiArrowRight, HiShieldCheck } from "react-icons/hi";
import { Link } from "react-router-dom";

import Footer from "../../components/layout/Footer/Footer";

const privacySections = [
  {
    title: "1. Information We Collect",
    paragraphs: [
      "Vogler Law Offices, PC may collect personal information that you voluntarily provide through this website, including your name, telephone number, email address, appointment preferences, legal-service interests and information submitted through contact or consultation forms.",
      "When permitted by the form, you may also submit documents related to your legal inquiry. Please do not submit highly sensitive, confidential or privileged information before the firm confirms that an attorney-client relationship has been established.",
    ],
  },
  {
    title: "2. How We Use Your Information",
    paragraphs: [
      "Information submitted through this website may be used to review your inquiry, respond to your appointment request, communicate with you, determine whether the firm may be able to assist and provide information about the firm’s services.",
      "The firm may also use information to maintain website security, improve website functionality, comply with legal obligations and protect the rights and interests of the firm and its clients.",
    ],
  },
  {
    title: "3. No Attorney-Client Relationship",
    paragraphs: [
      "Submitting information through this website does not create an attorney-client relationship. An attorney-client relationship is established only after the firm confirms acceptance of the matter and both the client and the firm complete any required engagement process.",
      "Until an attorney-client relationship has been formally established, information submitted through a general website form may not be protected by attorney-client privilege.",
    ],
  },
  {
    title: "4. Document Uploads",
    paragraphs: [
      "Documents submitted through the website are reviewed only for the purpose of evaluating and responding to the inquiry. You should not upload original documents, highly sensitive identification records, financial account information or confidential materials unless the firm specifically instructs you to do so.",
      "The firm cannot guarantee that every file type, file size or uploaded document will be successfully received.",
    ],
  },
  {
    title: "5. SMS and Electronic Communications",
    paragraphs: [
      "When you voluntarily provide consent, Vogler Law Offices, PC may send appointment notifications, service-related messages, alerts or occasional marketing communications by text message.",
      "Message frequency may vary. Message and data rates may apply. You may reply STOP to unsubscribe or HELP for assistance. Consent to receive text messages is not required to obtain legal services.",
    ],
  },
  {
    title: "6. Form Processing and Third-Party Services",
    paragraphs: [
      "Website forms may be processed through third-party service providers, including Formspree. These providers may receive and process information submitted through the forms according to their own privacy and security practices.",
      "The firm may also use website hosting, analytics, email, document-management or communication providers that process limited information necessary to provide their services.",
    ],
  },
  {
    title: "7. Cookies and Website Data",
    paragraphs: [
      "The website may use cookies or similar technologies to support website functionality, security, performance and user experience.",
      "Your browser may allow you to block or delete cookies. Disabling cookies may affect certain website functions.",
    ],
  },
  {
    title: "8. Information Sharing",
    paragraphs: [
      "Vogler Law Offices, PC does not sell personal information submitted through this website.",
      "Information may be shared with service providers assisting with website operations, communications, security, legal compliance or professional services. Information may also be disclosed when required by law, court order, regulatory obligation or to protect legal rights and safety.",
    ],
  },
  {
    title: "9. Data Security",
    paragraphs: [
      "The firm uses reasonable administrative, technical and organizational safeguards designed to protect information submitted through the website.",
      "However, no internet transmission, email system, website form or electronic storage method can be guaranteed to be completely secure.",
    ],
  },
  {
    title: "10. Data Retention",
    paragraphs: [
      "Information may be retained for as long as reasonably necessary to review and respond to inquiries, maintain business records, comply with legal obligations, resolve disputes and protect the firm’s legal interests.",
    ],
  },
  {
    title: "11. External Websites",
    paragraphs: [
      "This website may include links to government websites and other third-party resources. Vogler Law Offices, PC does not control and is not responsible for the privacy practices, security, availability or content of external websites.",
    ],
  },
  {
    title: "12. Your Privacy Choices",
    paragraphs: [
      "You may contact the firm to request an update or correction to personal information submitted through the website, subject to applicable legal, ethical and record-retention obligations.",
      "You may opt out of marketing communications by following the instructions included in the communication or by contacting the firm directly.",
    ],
  },
  {
    title: "13. Children’s Privacy",
    paragraphs: [
      "This website is not intended to collect personal information directly from children under 13. A parent or legal guardian should contact the firm on behalf of a minor.",
    ],
  },
  {
    title: "14. Changes to This Privacy Policy",
    paragraphs: [
      "Vogler Law Offices, PC may update this Privacy Policy from time to time. Updated terms will be posted on this page with a revised effective date.",
    ],
  },
];

export default function PrivacyPage() {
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
              <HiShieldCheck aria-hidden="true" />
            </div>

            <p className="mt-7 text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
              Website Policies
            </p>

            <h1 className="mt-5 max-w-[900px] font-serif text-[48px] leading-[1.05] tracking-[-0.025em] text-white sm:text-[60px] lg:text-[70px]">
              Privacy Policy
            </h1>

            <div
              className="mt-7 h-[3px] w-20 bg-[#d39a3c]"
              aria-hidden="true"
            />

            <p className="mt-8 max-w-[820px] text-[18px] leading-8 text-white/80">
              This Privacy Policy explains how Vogler Law Offices, PC
              collects, uses and protects information submitted through this
              website.
            </p>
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
            </aside>

            <article className="border border-[#ded8ce] bg-white px-6 py-9 sm:px-10 sm:py-12 lg:px-12">
              <div className="border-l-4 border-[#d39a3c] bg-[#f7f5f1] px-6 py-6">
                <p className="text-[15px] leading-8 text-[#455361]">
                  This policy applies to information collected through the
                  Vogler Law Offices, PC website. It does not replace any
                  separate privacy notices, engagement agreements or legal
                  obligations that may apply after an attorney-client
                  relationship is established.
                </p>
              </div>

              <div className="mt-10 space-y-10">
                {privacySections.map((section) => (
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
                  Questions about this Privacy Policy may be sent to{" "}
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
      </main>

      <Footer />
    </>
  );
}