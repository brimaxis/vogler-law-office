import {
  HiArrowRight,
  HiBriefcase,
  HiDocumentText,
  HiGlobeAlt,
  HiHome,
  HiOutlineScale,
  HiShieldCheck,
  HiUserGroup,
} from "react-icons/hi";
import { Link } from "react-router-dom";

import Footer from "../../components/layout/Footer/Footer";

const practiceAreas = [
  {
    title: "Family Law",
    description:
      "Guidance for divorce, child custody, child support, visitation, premarital agreements and domestic violence protection matters.",
    icon: HiUserGroup,
    image: "/images/practice/family-law.jpg",
    path: "/practice-areas/family-law",
  },
  {
    title: "Immigration Law",
    description:
      "Representation for individuals, families and businesses navigating immigration processes and cross-border legal matters.",
    icon: HiGlobeAlt,
    image: "/images/practice/immigration-law.jpg",
    path: "/practice-areas/immigration-law",
  },
  {
    title: "Estate Planning",
    description:
      "Thoughtful planning designed to protect your assets, preserve your wishes and provide security for the people you love.",
    icon: HiDocumentText,
    image: "/images/practice/estate-planning.jpg",
    path: "/practice-areas/estate-planning",
  },
  {
    title: "Brazilian Business and Tax Law",
    description:
      "Legal support for business formation, contracts, taxation, asset protection and matters involving the United States and Brazil.",
    icon: HiBriefcase,
    image: "/images/practice/brazilian-business-law.jpg",
    path: "/practice-areas/brazilian-business-tax-law",
  },
];

const approachItems = [
  {
    title: "Personalized Strategy",
    description:
      "Every legal matter is evaluated individually and supported by a strategy tailored to the client’s goals.",
    icon: HiOutlineScale,
  },
  {
    title: "Clear Communication",
    description:
      "Clients receive straightforward explanations, regular updates and practical guidance throughout the process.",
    icon: HiDocumentText,
  },
  {
    title: "Confidential Representation",
    description:
      "Every matter is handled with professionalism, discretion and careful attention to sensitive information.",
    icon: HiShieldCheck,
  },
  {
    title: "Cross-Border Perspective",
    description:
      "The firm assists clients with legal matters involving California, Washington State, the United States and Brazil.",
    icon: HiGlobeAlt,
  },
];

export default function PracticeAreasPage() {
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
              Legal Services
            </p>

            <h1 className="mt-5 max-w-[900px] font-serif text-[48px] leading-[1.05] tracking-[-0.025em] text-white sm:text-[60px] lg:text-[70px]">
              Our Practice Areas
            </h1>

            <div
              className="mt-7 h-[3px] w-20 bg-[#d39a3c]"
              aria-hidden="true"
            />

            <p className="mt-8 max-w-[790px] text-[18px] leading-8 text-white/80">
              Vogler Law Offices provides personalized legal guidance for
              individuals, families and businesses with matters involving
              California, Washington State and Brazil.
            </p>
          </div>
        </section>

        <section className="bg-[#f7f5f1] py-20 sm:py-24 lg:py-28">
          <div className="mx-auto w-full max-w-[1500px] px-6 sm:px-8 lg:px-10 xl:px-12">
            <div className="mx-auto max-w-[800px] text-center">
              <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
                How We Can Help
              </p>
              <h2 className="mt-4 font-serif text-[40px] leading-[1.12] tracking-[-0.02em] text-[#061d34] sm:text-[48px]">
                Comprehensive Legal Guidance
              </h2>
              <div className="mx-auto mt-6 h-[3px] w-16 bg-[#d39a3c]" aria-hidden="true" />
              <p className="mt-7 text-[16px] leading-8 text-[#66717c]">
                Explore our core practice areas and the services offered within each discipline.
              </p>
            </div>

            <div className="mt-16 space-y-8">
              <article className="grid overflow-hidden border border-[#ded8ce] bg-white lg:grid-cols-[380px_1fr]">
                <img src="/images/practice/family-law.jpg" alt="Family Law" className="h-full w-full object-cover min-h-[320px]" />
                <div className="p-10">
                  <h3 className="font-serif text-[34px] text-[#061d34]">Family Law</h3>
                  <p className="mt-4 text-[#66717c] leading-8">Compassionate representation for individuals and families through life's most important transitions.</p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2 text-[15px] text-[#061d34]">
                    <li>• Divorce</li><li>• Child Custody</li><li>• Child Support</li><li>• Visitation</li><li>• Domestic Violence</li><li>• Prenuptial Agreements</li>
                  </ul>
                  <Link to="/practice-areas/family-law" className="mt-8 inline-flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.08em] text-[#d39a3c]">Learn More <HiArrowRight/></Link>
                </div>
              </article>

              <article className="grid overflow-hidden border border-[#ded8ce] bg-white lg:grid-cols-[380px_1fr]">
                <img src="/images/practice/immigration-law.jpg" alt="Immigration Law" className="h-full w-full object-cover min-h-[320px]" />
                <div className="p-10">
                  <h3 className="font-serif text-[34px] text-[#061d34]">Immigration Law</h3>
                  <p className="mt-4 text-[#66717c] leading-8">Guidance through immigration matters for individuals, families and employers.</p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2 text-[15px] text-[#061d34]">
                    <li>• Family Petitions</li><li>• Green Cards</li><li>• Citizenship</li><li>• Visas</li><li>• Waivers</li><li>• Consular Processing</li>
                  </ul>
                  <Link to="/practice-areas/immigration-law" className="mt-8 inline-flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.08em] text-[#d39a3c]">Learn More <HiArrowRight/></Link>
                </div>
              </article>

              <article className="grid overflow-hidden border border-[#ded8ce] bg-white lg:grid-cols-[380px_1fr]">
                <img src="/images/practice/estate-planning.jpg" alt="Estate Planning" className="h-full w-full object-cover min-h-[320px]" />
                <div className="p-10">
                  <h3 className="font-serif text-[34px] text-[#061d34]">Estate Planning</h3>
                  <p className="mt-4 text-[#66717c] leading-8">Protect your assets and ensure your wishes are honored.</p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2 text-[15px] text-[#061d34]">
                    <li>• Wills</li><li>• Trusts</li><li>• Powers of Attorney</li><li>• Advance Directives</li><li>• Probate Planning</li><li>• Asset Protection</li>
                  </ul>
                  <Link to="/practice-areas/estate-planning" className="mt-8 inline-flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.08em] text-[#d39a3c]">Learn More <HiArrowRight/></Link>
                </div>
              </article>

              <article className="grid overflow-hidden border border-[#ded8ce] bg-white lg:grid-cols-[380px_1fr]">
                <img src="/images/practice/brazilian-business-law.jpg" alt="Brazilian Business and Tax Law" className="h-full w-full object-cover min-h-[320px]" />
                <div className="p-10">
                  <h3 className="font-serif text-[34px] text-[#061d34]">Brazilian Business & Tax Law</h3>
                  <p className="mt-4 text-[#66717c] leading-8">Cross-border legal solutions connecting the United States and Brazil.</p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2 text-[15px] text-[#061d34]">
                    <li>• Business Formation</li><li>• Contracts</li><li>• Tax Planning</li><li>• International Transactions</li><li>• Corporate Advice</li><li>• Asset Protection</li>
                  </ul>
                  <Link to="/practice-areas/brazilian-business-tax-law" className="mt-8 inline-flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.08em] text-[#d39a3c]">Learn More <HiArrowRight/></Link>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="bg-white py-20 sm:py-24 lg:py-28">
          <div className="mx-auto grid w-full max-w-[1500px] gap-14 px-6 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-10 xl:px-12">
            <div className="flex items-center">
              <div>
                <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
                  Our Approach
                </p>

                <h2 className="mt-4 font-serif text-[40px] leading-[1.12] tracking-[-0.02em] text-[#061d34] sm:text-[48px]">
                  Legal Support Built Around You
                </h2>

                <div
                  className="mt-6 h-[3px] w-16 bg-[#d39a3c]"
                  aria-hidden="true"
                />

                <p className="mt-7 text-[16px] leading-8 text-[#66717c]">
                  Legal matters often involve important personal, financial and
                  professional decisions. The firm provides direct communication
                  and practical guidance so clients understand their options and
                  feel supported throughout the process.
                </p>

                <p className="mt-5 text-[16px] leading-8 text-[#66717c]">
                  Every strategy is developed with careful attention to the
                  facts, applicable law and the client’s short-term and long-term
                  objectives.
                </p>

                <Link
                  to="/contact"
                  className="mt-9 inline-flex min-h-[52px] items-center justify-center gap-4 bg-[#061d34] px-8 text-[13px] font-bold uppercase tracking-[0.06em] text-white transition-colors duration-200 hover:bg-[#d39a3c] hover:text-[#061d34]"
                >
                  Discuss Your Legal Matter

                  <HiArrowRight
                    className="text-lg"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {approachItems.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    key={item.title}
                    className="border border-[#ded8ce] bg-[#f7f5f1] px-7 py-8"
                  >
                    <div className="flex h-14 w-14 items-center justify-center bg-[#061d34] text-[27px] text-[#d39a3c]">
                      <Icon aria-hidden="true" />
                    </div>

                    <h3 className="mt-6 font-serif text-[25px] leading-tight text-[#061d34]">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-[15px] leading-7 text-[#66717c]">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-[#f7f5f1] py-20 sm:py-24">
          <div className="mx-auto grid w-full max-w-[1500px] gap-8 px-6 sm:px-8 md:grid-cols-3 lg:px-10 xl:px-12">
            <div className="border border-[#ded8ce] bg-white px-8 py-8 text-center">
              <HiHome
                className="mx-auto text-[34px] text-[#d39a3c]"
                aria-hidden="true"
              />

              <h3 className="mt-5 font-serif text-[25px] text-[#061d34]">
                California
              </h3>

              <p className="mt-3 text-[15px] leading-7 text-[#66717c]">
                Personalized legal services for individuals, families and
                businesses throughout California.
              </p>
            </div>

            <div className="border border-[#ded8ce] bg-white px-8 py-8 text-center">
              <HiOutlineScale
                className="mx-auto text-[34px] text-[#d39a3c]"
                aria-hidden="true"
              />

              <h3 className="mt-5 font-serif text-[25px] text-[#061d34]">
                Washington State
              </h3>

              <p className="mt-3 text-[15px] leading-7 text-[#66717c]">
                Strategic legal representation for matters connected to
                Washington State.
              </p>
            </div>

            <div className="border border-[#ded8ce] bg-white px-8 py-8 text-center">
              <HiGlobeAlt
                className="mx-auto text-[34px] text-[#d39a3c]"
                aria-hidden="true"
              />

              <h3 className="mt-5 font-serif text-[25px] text-[#061d34]">
                Brazil
              </h3>

              <p className="mt-3 text-[15px] leading-7 text-[#66717c]">
                Cross-border guidance for clients with personal and business
                interests involving Brazil.
              </p>
            </div>
          </div>
        </section>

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

          <div className="relative mx-auto flex w-full max-w-[1500px] flex-col items-center px-6 py-20 text-center sm:px-8 sm:py-24 lg:px-10 xl:px-12">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
              Schedule a Consultation
            </p>

            <h2 className="mt-5 max-w-[900px] font-serif text-[42px] leading-[1.12] tracking-[-0.02em] text-white sm:text-[52px]">
              Let’s Talk About Your Legal Needs
            </h2>

            <p className="mt-7 max-w-[720px] text-[17px] leading-8 text-white/75">
              Contact Vogler Law Offices to discuss your situation and learn
              more about the legal options available to you.
            </p>

            <Link
              to="/contact"
              className="mt-9 inline-flex min-h-[54px] items-center justify-center gap-4 bg-[#d39a3c] px-9 text-[13px] font-bold uppercase tracking-[0.06em] text-[#061d34] transition-colors duration-200 hover:bg-white"
            >
              Free Consultation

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