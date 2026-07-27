import {
  HiArrowRight,
  HiBookOpen,
  HiDocumentSearch,
  HiExternalLink,
  HiGlobeAlt,
  HiIdentification,
  HiOutlineOfficeBuilding,
  HiOutlineQuestionMarkCircle,
  HiSearch,
} from "react-icons/hi";
import { Link } from "react-router-dom";

import Footer from "../../components/layout/Footer/Footer";

const officialResources = [
  {
    title: "USCIS",
    description:
      "Official information about immigration benefits, forms, filing requirements and current immigration services.",
    url: "https://www.uscis.gov/",
    icon: HiOutlineOfficeBuilding,
  },
  {
    title: "U.S. Department of State",
    description:
      "Official visa, passport, consular and international travel information from the U.S. Department of State.",
    url: "https://travel.state.gov/",
    icon: HiGlobeAlt,
  },
  {
    title: "Find Your Representative",
    description:
      "Search by ZIP code to locate your congressional representative and official contact information.",
    url: "https://www.house.gov/representatives/find-your-representative",
    icon: HiIdentification,
  },
  {
    title: "Visa Bulletin",
    description:
      "Review current immigrant visa availability and monthly preference-category filing information.",
    url: "https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin.html",
    icon: HiBookOpen,
  },
  {
    title: "USCIS Case Status",
    description:
      "Use your USCIS receipt number to review the current status of an immigration application or petition.",
    url: "https://egov.uscis.gov/",
    icon: HiSearch,
  },
  {
    title: "USCIS Forms",
    description:
      "Search immigration forms, filing instructions, editions and associated filing information.",
    url: "https://www.uscis.gov/forms/all-forms",
    icon: HiDocumentSearch,
  },
];

const internalResources = [
  {
    title: "Legal Insights",
    description:
      "Read general explanations about family law, immigration, estate planning and international legal matters.",
    path: "/resources/legal-insights",
    icon: HiBookOpen,
  },
  {
    title: "Frequently Asked Questions",
    description:
      "Find answers to common questions about consultations, legal services, documents and working with the firm.",
    path: "/resources/faq",
    icon: HiOutlineQuestionMarkCircle,
  },
];

export default function ResourcesPage() {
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
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
              Helpful Information
            </p>

            <h1 className="mt-5 max-w-[900px] font-serif text-[48px] leading-[1.05] tracking-[-0.025em] text-white sm:text-[60px] lg:text-[70px]">
              Legal Resources
            </h1>

            <div
              className="mt-7 h-[3px] w-20 bg-[#d39a3c]"
              aria-hidden="true"
            />

            <p className="mt-8 max-w-[820px] text-[18px] leading-8 text-white/80">
              Access trusted government resources, legal information and
              answers to common questions about legal matters and the
              consultation process.
            </p>
          </div>
        </section>

        <section className="bg-white py-20 sm:py-24 lg:py-28">
          <div className="mx-auto grid w-full max-w-[1500px] gap-14 px-6 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:px-10 xl:px-12">
            <div>
              <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
                Official Websites
              </p>

              <h2 className="mt-4 font-serif text-[40px] leading-[1.12] tracking-[-0.02em] text-[#061d34] sm:text-[48px]">
                Government and Immigration Resources
              </h2>

              <div
                className="mt-6 h-[3px] w-16 bg-[#d39a3c]"
                aria-hidden="true"
              />

              <p className="mt-7 text-[16px] leading-8 text-[#66717c]">
                Select one of the official websites to obtain current
                government information, review a case status, locate forms or
                check visa availability.
              </p>

              <div className="mt-9 border-l-4 border-[#d39a3c] bg-[#f7f5f1] px-6 py-5">
                <p className="text-[14px] leading-7 text-[#455361]">
                  External government websites open in a separate browser tab.
                  Vogler Law Offices does not control the content or
                  availability of external websites.
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {officialResources.map((resource) => {
                const Icon = resource.icon;

                return (
                  <a
                    key={resource.title}
                    href={resource.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex min-h-[250px] flex-col border border-[#ded8ce] bg-[#f7f5f1] px-7 py-8 transition duration-300 hover:-translate-y-1 hover:border-[#d39a3c] hover:bg-white hover:shadow-xl"
                  >
                    <div className="flex items-start justify-between gap-5">
                      <div className="flex h-14 w-14 items-center justify-center bg-[#061d34] text-[27px] text-[#d39a3c]">
                        <Icon aria-hidden="true" />
                      </div>

                      <HiExternalLink
                        className="text-[21px] text-[#d39a3c]"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-6 font-serif text-[27px] leading-tight text-[#061d34] transition-colors group-hover:text-[#d39a3c]">
                      {resource.title}
                    </h3>

                    <p className="mt-4 flex-1 text-[14px] leading-7 text-[#66717c]">
                      {resource.description}
                    </p>

                    <span className="mt-6 inline-flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.08em] text-[#d39a3c]">
                      Visit Official Website

                      <HiArrowRight
                        className="text-[17px]"
                        aria-hidden="true"
                      />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-[#f7f5f1] py-20 sm:py-24 lg:py-28">
          <div className="mx-auto w-full max-w-[1500px] px-6 sm:px-8 lg:px-10 xl:px-12">
            <div className="mx-auto max-w-[820px] text-center">
              <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
                Learn More
              </p>

              <h2 className="mt-4 font-serif text-[40px] leading-[1.12] tracking-[-0.02em] text-[#061d34] sm:text-[48px]">
                Explore Our Legal Information
              </h2>

              <div
                className="mx-auto mt-6 h-[3px] w-16 bg-[#d39a3c]"
                aria-hidden="true"
              />

              <p className="mt-7 text-[16px] leading-8 text-[#66717c]">
                Review general legal information or find answers to common
                questions before scheduling your consultation.
              </p>
            </div>

            <div className="mx-auto mt-14 grid max-w-[1050px] gap-7 md:grid-cols-2">
              {internalResources.map((resource) => {
                const Icon = resource.icon;

                return (
                  <Link
                    key={resource.path}
                    to={resource.path}
                    className="group border border-[#ded8ce] bg-white px-9 py-10 transition duration-300 hover:-translate-y-1 hover:border-[#d39a3c] hover:shadow-xl"
                  >
                    <div className="flex h-16 w-16 items-center justify-center bg-[#061d34] text-[30px] text-[#d39a3c]">
                      <Icon aria-hidden="true" />
                    </div>

                    <h3 className="mt-7 font-serif text-[31px] leading-tight text-[#061d34] transition-colors group-hover:text-[#d39a3c]">
                      {resource.title}
                    </h3>

                    <p className="mt-5 text-[15px] leading-7 text-[#66717c]">
                      {resource.description}
                    </p>

                    <span className="mt-8 inline-flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.08em] text-[#d39a3c]">
                      View Resource

                      <HiArrowRight
                        className="text-[18px]"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#061d34]">
          <div className="relative mx-auto flex w-full max-w-[1500px] flex-col items-center px-6 py-20 text-center sm:px-8 sm:py-24 lg:px-10 xl:px-12">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
              Personalized Legal Advice
            </p>

            <h2 className="mt-5 max-w-[900px] font-serif text-[42px] leading-[1.12] tracking-[-0.02em] text-white sm:text-[52px]">
              Online Resources Cannot Replace Advice About Your Case
            </h2>

            <p className="mt-7 max-w-[750px] text-[17px] leading-8 text-white/75">
              Contact Vogler Law Offices to discuss your circumstances and
              receive legal guidance based on your specific needs.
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