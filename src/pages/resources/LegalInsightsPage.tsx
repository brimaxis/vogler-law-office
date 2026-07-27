import {
  HiArrowRight,
  HiBriefcase,
  HiDocumentText,
  HiGlobeAlt,
  HiOutlineScale,
  HiUserGroup,
} from "react-icons/hi";
import { Link } from "react-router-dom";

import Footer from "../../components/layout/Footer/Footer";

const insights = [
  {
    title: "Preparing for a Family Law Consultation",
    category: "Family Law",
    description:
      "Learn which documents, dates and questions may help make an initial family-law consultation more productive.",
    icon: HiUserGroup,
  },
  {
    title: "Understanding Child Custody Decisions",
    category: "Family Law",
    description:
      "A general introduction to common factors considered in custody and visitation matters.",
    icon: HiOutlineScale,
  },
  {
    title: "Organizing Immigration Documents",
    category: "Immigration",
    description:
      "Review practical ways to organize identity documents, notices, application records and immigration correspondence.",
    icon: HiGlobeAlt,
  },
  {
    title: "Why Estate Planning Matters",
    category: "Estate Planning",
    description:
      "Understand how wills, trusts, powers of attorney and healthcare directives may work together.",
    icon: HiDocumentText,
  },
  {
    title: "Cross-Border Legal Planning",
    category: "International Matters",
    description:
      "General considerations for individuals and businesses with legal interests in the United States and Brazil.",
    icon: HiGlobeAlt,
  },
  {
    title: "Preparing Business Agreements",
    category: "Business Law",
    description:
      "Learn why clear written agreements, responsibilities and dispute provisions are important for businesses.",
    icon: HiBriefcase,
  },
];

export default function LegalInsightsPage() {
  return (
    <>
      <main>
        <section className="bg-[#061d34]">
          <div className="mx-auto w-full max-w-[1500px] px-6 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28 xl:px-12">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
              Resources
            </p>

            <h1 className="mt-5 font-serif text-[48px] leading-[1.05] text-white sm:text-[60px] lg:text-[70px]">
              Legal Insights
            </h1>

            <div className="mt-7 h-[3px] w-20 bg-[#d39a3c]" />

            <p className="mt-8 max-w-[800px] text-[18px] leading-8 text-white/80">
              General educational information about common legal matters and
              steps clients can take to prepare for a consultation.
            </p>
          </div>
        </section>

        <section className="bg-[#f7f5f1] py-20 sm:py-24 lg:py-28">
          <div className="mx-auto w-full max-w-[1500px] px-6 sm:px-8 lg:px-10 xl:px-12">
            <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
              {insights.map((insight) => {
                const Icon = insight.icon;

                return (
                  <article
                    key={insight.title}
                    className="border border-[#ded8ce] bg-white px-8 py-9 transition duration-300 hover:-translate-y-1 hover:border-[#d39a3c] hover:shadow-xl"
                  >
                    <div className="flex h-15 w-15 items-center justify-center bg-[#061d34] p-4 text-[28px] text-[#d39a3c]">
                      <Icon aria-hidden="true" />
                    </div>

                    <p className="mt-7 text-[12px] font-bold uppercase tracking-[0.14em] text-[#d39a3c]">
                      {insight.category}
                    </p>

                    <h2 className="mt-4 font-serif text-[29px] leading-tight text-[#061d34]">
                      {insight.title}
                    </h2>

                    <p className="mt-5 text-[15px] leading-7 text-[#66717c]">
                      {insight.description}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="mt-14 text-center">
              <Link
                to="/resources"
                className="inline-flex min-h-[52px] items-center justify-center gap-4 border border-[#061d34] px-8 text-[13px] font-bold uppercase tracking-[0.07em] text-[#061d34] transition-colors hover:bg-[#061d34] hover:text-white"
              >
                Return to All Resources

                <HiArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-[#061d34] py-20 text-center sm:py-24">
          <div className="mx-auto max-w-[900px] px-6">
            <h2 className="font-serif text-[42px] leading-tight text-white sm:text-[52px]">
              Have Questions About Your Legal Matter?
            </h2>

            <p className="mt-6 text-[17px] leading-8 text-white/75">
              General information is not a substitute for legal advice based
              on your specific facts and circumstances.
            </p>

            <Link
              to="/contact"
              className="mt-9 inline-flex min-h-[54px] items-center justify-center gap-4 bg-[#d39a3c] px-9 text-[13px] font-bold uppercase tracking-[0.07em] text-[#061d34]"
            >
              Schedule a Consultation

              <HiArrowRight aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}