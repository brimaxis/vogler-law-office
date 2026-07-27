import {
  HiArrowRight,
  HiCheckCircle,
  HiGlobeAlt,
  HiScale,
  HiShieldCheck,
  HiUsers,
} from "react-icons/hi";
import { Link } from "react-router-dom";
import Footer from "../../components/layout/Footer/Footer";

const values = [
  {
    title: "Personal Attention",
    description:
      "Every client receives direct communication, thoughtful guidance and a legal strategy tailored to their specific needs.",
    icon: HiUsers,
  },
  {
    title: "Integrity",
    description:
      "The firm approaches every matter with honesty, professionalism and a commitment to protecting each client’s interests.",
    icon: HiShieldCheck,
  },
  {
    title: "Practical Solutions",
    description:
      "Legal advice is focused on clear options, realistic expectations and strategies designed to support long-term goals.",
    icon: HiScale,
  },
  {
    title: "International Perspective",
    description:
      "The firm serves clients with legal matters connected to California, Washington State, the United States and Brazil.",
    icon: HiGlobeAlt,
  },
];

const commitments = [
  "Clear and responsive communication",
  "Personalized legal strategies",
  "Careful preparation and attention to detail",
  "Professional and confidential representation",
  "Practical guidance throughout the legal process",
  "Respect for every client’s goals and circumstances",
];

export default function AboutPage() {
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
              About Vogler Law Offices
            </p>

            <h1 className="mt-5 max-w-[900px] font-serif text-[48px] leading-[1.05] tracking-[-0.025em] text-white sm:text-[60px] lg:text-[70px]">
              Legal Experience With a Personal Touch
            </h1>

            <div
              className="mt-7 h-[3px] w-20 bg-[#d39a3c]"
              aria-hidden="true"
            />

            <p className="mt-8 max-w-[760px] text-[18px] leading-8 text-white/80">
              Vogler Law Offices provides thoughtful, personalized legal
              representation for individuals, families and businesses
              with matters connected to the United States and Brazil.
            </p>
          </div>
        </section>

        <section className="bg-white py-20 sm:py-24 lg:py-28">
          <div className="mx-auto grid w-full max-w-[1500px] gap-14 px-6 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-10 xl:px-12">
            <div className="relative min-h-[520px] overflow-hidden bg-[#e7e3dc]">
              <img
                src="/images/team/attorney-portrait.jpg"
                alt="Attorney at Vogler Law Offices"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />

              <div
                className="absolute inset-0 bg-gradient-to-t from-[#061d34]/55 via-transparent to-transparent"
                aria-hidden="true"
              />

              <div className="absolute bottom-0 left-0 bg-[#d39a3c] px-8 py-6">
                <p className="text-[12px] font-bold uppercase tracking-[0.15em] text-[#061d34]">
                  Boutique Legal Representation
                </p>

                <p className="mt-2 font-serif text-[25px] leading-tight text-[#061d34]">
                  Professional Experience.
                  <span className="block">Personal Commitment.</span>
                </p>
              </div>
            </div>

            <div className="flex items-center">
              <div>
                <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
                  Our Firm
                </p>

                <h2 className="mt-4 font-serif text-[40px] leading-[1.12] tracking-[-0.02em] text-[#061d34] sm:text-[48px]">
                  Representation Built Around the Client
                </h2>

                <div
                  className="mt-6 h-[3px] w-16 bg-[#d39a3c]"
                  aria-hidden="true"
                />

                <p className="mt-7 text-[17px] leading-8 text-[#455361]">
                  Legal matters can feel complex and overwhelming. Vogler
                  Law Offices provides clear guidance, direct communication
                  and practical legal strategies designed around each
                  client’s circumstances and goals.
                </p>

                <p className="mt-5 text-[16px] leading-8 text-[#66717c]">
                  The firm’s boutique approach allows every matter to
                  receive careful preparation and personal attention.
                  Clients are kept informed throughout the process and
                  receive straightforward explanations of their options.
                </p>

                <p className="mt-5 text-[16px] leading-8 text-[#66717c]">
                  With an international perspective and experience serving
                  clients connected to California, Washington State and
                  Brazil, the firm is committed to providing professional,
                  respectful and confidential representation.
                </p>

                <Link
                  to="/contact"
                  className="mt-9 inline-flex min-h-[52px] items-center justify-center gap-4 bg-[#061d34] px-8 text-[13px] font-bold uppercase tracking-[0.06em] text-white transition-colors duration-200 hover:bg-[#d39a3c] hover:text-[#061d34]"
                >
                  Contact the Firm

                  <HiArrowRight
                    className="text-lg"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#f7f5f1] py-20 sm:py-24 lg:py-28">
          <div className="mx-auto w-full max-w-[1500px] px-6 sm:px-8 lg:px-10 xl:px-12">
            <div className="mx-auto max-w-[780px] text-center">
              <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
                Our Values
              </p>

              <h2 className="mt-4 font-serif text-[40px] leading-[1.12] tracking-[-0.02em] text-[#061d34] sm:text-[48px]">
                The Principles Behind Our Work
              </h2>

              <div
                className="mx-auto mt-6 h-[3px] w-16 bg-[#d39a3c]"
                aria-hidden="true"
              />

              <p className="mt-7 text-[16px] leading-8 text-[#66717c]">
                Every client relationship is built on trust, communication
                and a genuine commitment to providing thoughtful legal
                representation.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {values.map((value) => {
                const Icon = value.icon;

                return (
                  <article
                    key={value.title}
                    className="group border border-[#ded8ce] bg-white px-8 py-9 transition duration-300 hover:-translate-y-1 hover:border-[#d39a3c] hover:shadow-xl"
                  >
                    <div className="flex h-16 w-16 items-center justify-center bg-[#061d34] text-[30px] text-[#d39a3c]">
                      <Icon aria-hidden="true" />
                    </div>

                    <h3 className="mt-7 font-serif text-[26px] leading-tight text-[#061d34]">
                      {value.title}
                    </h3>

                    <p className="mt-4 text-[15px] leading-7 text-[#66717c]">
                      {value.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-white py-20 sm:py-24 lg:py-28">
          <div className="mx-auto grid w-full max-w-[1500px] gap-14 px-6 sm:px-8 lg:grid-cols-2 lg:px-10 xl:px-12">
            <div>
              <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
                Our Commitment
              </p>

              <h2 className="mt-4 font-serif text-[40px] leading-[1.12] tracking-[-0.02em] text-[#061d34] sm:text-[48px]">
                Clear Guidance at Every Stage
              </h2>

              <div
                className="mt-6 h-[3px] w-16 bg-[#d39a3c]"
                aria-hidden="true"
              />

              <p className="mt-7 max-w-[610px] text-[16px] leading-8 text-[#66717c]">
                Clients deserve to understand their legal options and feel
                confident in the strategy being developed for their matter.
                The firm provides consistent support from the first
                consultation through the conclusion of the legal process.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {commitments.map((commitment) => (
                <div
                  key={commitment}
                  className="flex items-start gap-3 border border-[#e1dcd3] bg-[#f7f5f1] px-5 py-5"
                >
                  <HiCheckCircle
                    className="mt-1 shrink-0 text-[22px] text-[#d39a3c]"
                    aria-hidden="true"
                  />

                  <span className="text-[15px] font-semibold leading-6 text-[#061d34]">
                    {commitment}
                  </span>
                </div>
              ))}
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
              Let’s Discuss Your Legal Needs
            </p>

            <h2 className="mt-5 max-w-[900px] font-serif text-[42px] leading-[1.12] tracking-[-0.02em] text-white sm:text-[52px]">
              Personalized Legal Guidance Starts With a Conversation
            </h2>

            <p className="mt-7 max-w-[720px] text-[17px] leading-8 text-white/75">
              Contact Vogler Law Offices to discuss your legal matter and
              learn more about the next steps available to you.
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