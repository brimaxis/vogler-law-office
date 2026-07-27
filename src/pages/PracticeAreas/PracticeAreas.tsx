import {
  HiArrowRight,
  HiBriefcase,
  HiGlobeAlt,
  HiHome,
  HiScale,
  HiUserGroup,
} from "react-icons/hi";
import { Link } from "react-router-dom";

const practiceAreas = [
  {
    title: "Immigration Law",
    description:
      "Strategic guidance for individuals, families and businesses navigating United States immigration matters.",
    icon: HiGlobeAlt,
    path: "/practice-areas/immigration-law",
  },
  {
    title: "Business Law",
    description:
      "Practical legal support for business formation, contracts, transactions and ongoing corporate matters.",
    icon: HiBriefcase,
    path: "/practice-areas/business-law",
  },
  {
    title: "Estate Planning",
    description:
      "Personalized estate plans designed to protect your assets, your wishes and the people who matter most.",
    icon: HiScale,
    path: "/practice-areas/estate-planning",
  },
  {
    title: "Family Law",
    description:
      "Compassionate representation for sensitive family matters requiring clarity, discretion and commitment.",
    icon: HiUserGroup,
    path: "/practice-areas/family-law",
  },
  {
    title: "Real Estate Law",
    description:
      "Legal guidance for residential and commercial property transactions, agreements and related disputes.",
    icon: HiHome,
    path: "/practice-areas/real-estate-law",
  },
];

export default function PracticeAreas() {
  return (
    <section className="bg-[#f7f5f1] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-8 lg:px-10 xl:px-12">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
            How We Can Help
          </p>

          <h2 className="mt-4 font-serif text-[40px] leading-[1.12] tracking-[-0.02em] text-[#061d34] sm:text-[48px]">
            Practice Areas
          </h2>

          <div
            className="mx-auto mt-5 h-[3px] w-16 bg-[#d39a3c]"
            aria-hidden="true"
          />

          <p className="mt-6 text-[16px] leading-7 text-[#536170]">
            Comprehensive legal services delivered with experience,
            integrity and a personal commitment to every client.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
          {practiceAreas.map((practiceArea) => {
            const Icon = practiceArea.icon;

            return (
              <article
                key={practiceArea.title}
                className="group flex min-h-[350px] flex-col border border-[#d9d4ca] bg-white px-7 py-9 transition duration-300 hover:-translate-y-1 hover:border-[#d39a3c] hover:shadow-[0_18px_45px_rgba(6,29,52,0.12)]"
              >
                <div className="flex h-16 w-16 items-center justify-center bg-[#061d34] text-[30px] text-[#d39a3c] transition-colors duration-300 group-hover:bg-[#d39a3c] group-hover:text-[#061d34]">
                  <Icon aria-hidden="true" />
                </div>

                <h3 className="mt-7 font-serif text-[25px] leading-tight text-[#061d34]">
                  {practiceArea.title}
                </h3>

                <p className="mt-4 flex-1 text-[15px] leading-7 text-[#66717c]">
                  {practiceArea.description}
                </p>

                <Link
                  to={practiceArea.path}
                  className="mt-7 inline-flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.08em] text-[#061d34] transition-colors duration-200 hover:text-[#d39a3c]"
                >
                  Learn More
                  <HiArrowRight
                    className="text-lg text-[#d39a3c]"
                    aria-hidden="true"
                  />
                </Link>
              </article>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            to="/practice-areas"
            className="inline-flex min-h-[52px] items-center justify-center gap-4 bg-[#061d34] px-8 text-[13px] font-bold uppercase tracking-[0.05em] text-white transition-colors duration-200 hover:bg-[#d39a3c] hover:text-[#061d34]"
          >
            View All Practice Areas
            <HiArrowRight
              className="text-lg"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}