import {
  HiArrowRight,
  HiBriefcase,
  HiDocumentText,
  HiGlobeAlt,
  HiOutlineAcademicCap,
  HiOutlineScale,
  HiShieldCheck,
} from "react-icons/hi";
import { Link } from "react-router-dom";

import Footer from "../../components/layout/Footer/Footer";

const michaelCredentials = [
  "Licensed to practice law in California",
  "Licensed to practice law in Washington State",
  "Admitted to all Federal Courts in California",
  "United States Court of Appeal for the Ninth Circuit",
  "Supreme Court of the United States",
  "United States Army Court of Criminal Appeals",
  "United States Court of Appeals for the Armed Forces",
];

const michaelPracticeAreas = [
  "Family Law",
  "Divorce and Child Custody",
  "Domestic Violence Prevention",
  "Parental Rights",
  "International Child Abduction",
  "Immigration",
  "Guardianship",
  "Estate Planning",
  "Civil Litigation",
  "Military Law",
];

const anaCredentials = [
  "Licensed to practice law in California",
  "Licensed to practice law in Brazil",
  "Member of the State Bar of California",
  "Member of Ordem dos Advogados do Brasil – RS",
  "United States Federal District Court for the Central District of California",
  "Admitted to state and federal courts of Brazil",
  "Bachelor Degree of Law from PUCRS",
  "Master Degree of Law in Constitutional Rights from PUCRS",
];

const anaPracticeAreas = [
  "International Family Law",
  "Brazilian Tax Law",
  "Business Law",
  "Contracts Law",
  "Family Immigration Law",
  "Estate Planning",
  "Premarital Agreements",
  "Business Organization",
  "Cross-Border Legal Matters",
];

const teamValues = [
  {
    title: "Experienced Counsel",
    description:
      "Extensive legal experience across state, federal, military and international matters.",
    icon: HiOutlineScale,
  },
  {
    title: "International Perspective",
    description:
      "Legal guidance for clients with personal and business interests in the United States and Brazil.",
    icon: HiGlobeAlt,
  },
  {
    title: "Personal Attention",
    description:
      "Every client receives direct communication and a legal strategy tailored to their goals.",
    icon: HiShieldCheck,
  },
  {
    title: "Practical Guidance",
    description:
      "Clear explanations and realistic legal solutions throughout every stage of the process.",
    icon: HiDocumentText,
  },
];

export default function TeamPage() {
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
              Meet Our Attorneys
            </p>

            <h1 className="mt-5 max-w-[900px] font-serif text-[48px] leading-[1.05] tracking-[-0.025em] text-white sm:text-[60px] lg:text-[70px]">
              Experienced. Dedicated. Here for You.
            </h1>

            <div
              className="mt-7 h-[3px] w-20 bg-[#d39a3c]"
              aria-hidden="true"
            />

            <p className="mt-8 max-w-[800px] text-[18px] leading-8 text-white/80">
              Vogler Law Offices combines extensive legal experience,
              international perspective and personalized representation for
              individuals, families and businesses.
            </p>
          </div>
        </section>

        <section className="bg-white py-20 sm:py-24 lg:py-28">
          <div className="mx-auto w-full max-w-[1500px] px-6 sm:px-8 lg:px-10 xl:px-12">
            <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
              <div className="relative overflow-hidden bg-[#e4e0d9]">
                <img
                  src="/images/team/michael-vogler.png"
                  alt="Michael J. Vogler, Attorney at Law"
                  className="h-[620px] w-full object-cover object-top"
                />

                <div
                  className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061d34] via-[#061d34]/85 to-transparent px-8 pb-8 pt-28"
                  aria-hidden="true"
                />

                <div className="absolute bottom-8 left-8 right-8">
                  <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
                    Attorney at Law
                  </p>

                  <h2 className="mt-2 font-serif text-[36px] leading-tight text-white">
                    Michael J. Vogler
                  </h2>
                </div>
              </div>

              <div>
                <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
                  Michael J. Vogler
                </p>

                <h2 className="mt-4 font-serif text-[40px] leading-[1.12] tracking-[-0.02em] text-[#061d34] sm:text-[48px]">
                  Extensive State, Federal and Military Law Experience
                </h2>

                <div
                  className="mt-6 h-[3px] w-16 bg-[#d39a3c]"
                  aria-hidden="true"
                />

                <p className="mt-7 text-[16px] leading-8 text-[#66717c]">
                  Michael J. Vogler is licensed to practice law in California,
                  Washington State and in all Federal Courts in California,
                  including the United States Court of Appeal for the Ninth
                  Circuit and the Supreme Court of the United States.
                </p>

                <p className="mt-5 text-[16px] leading-8 text-[#66717c]">
                  As a former military Judge Advocate, Mr. Vogler is also a
                  member of the United States Army Court of Criminal Appeals
                  and the United States Court of Appeals for the Armed Forces.
                </p>

                <p className="mt-5 text-[16px] leading-8 text-[#66717c]">
                  His practice includes family law, divorce, child custody,
                  domestic violence prevention, parental rights, immigration,
                  guardianship, estate planning, civil litigation and matters
                  involving international child abduction.
                </p>

                <p className="mt-5 text-[16px] leading-8 text-[#66717c]">
                  Mr. Vogler has represented active-duty military service
                  members in state and federal courts and is an active member
                  of the National Guard Association of the United States.
                </p>

                <div className="mt-9 grid gap-8 md:grid-cols-2">
                  <div>
                    <div className="flex items-center gap-3">
                      <HiOutlineAcademicCap
                        className="text-[27px] text-[#d39a3c]"
                        aria-hidden="true"
                      />

                      <h3 className="font-serif text-[25px] text-[#061d34]">
                        Admissions
                      </h3>
                    </div>

                    <ul className="mt-5 space-y-3">
                      {michaelCredentials.map((credential) => (
                        <li
                          key={credential}
                          className="flex items-start gap-3 text-[14px] leading-6 text-[#66717c]"
                        >
                          <span
                            className="mt-[9px] h-[6px] w-[6px] shrink-0 bg-[#d39a3c]"
                            aria-hidden="true"
                          />

                          {credential}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="flex items-center gap-3">
                      <HiBriefcase
                        className="text-[27px] text-[#d39a3c]"
                        aria-hidden="true"
                      />

                      <h3 className="font-serif text-[25px] text-[#061d34]">
                        Practice Areas
                      </h3>
                    </div>

                    <ul className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-1">
                      {michaelPracticeAreas.map((practiceArea) => (
                        <li
                          key={practiceArea}
                          className="flex items-start gap-3 text-[14px] leading-6 text-[#66717c]"
                        >
                          <span
                            className="mt-[9px] h-[6px] w-[6px] shrink-0 bg-[#d39a3c]"
                            aria-hidden="true"
                          />

                          {practiceArea}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Link
                  to="/contact"
                  className="mt-10 inline-flex min-h-[52px] items-center justify-center gap-4 bg-[#061d34] px-8 text-[13px] font-bold uppercase tracking-[0.06em] text-white transition-colors duration-200 hover:bg-[#d39a3c] hover:text-[#061d34]"
                >
                  Schedule a Consultation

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
            <div className="grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
              <div className="order-2 lg:order-1">
                <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
                  Ana Clara Alves Vogler
                </p>

                <h2 className="mt-4 font-serif text-[40px] leading-[1.12] tracking-[-0.02em] text-[#061d34] sm:text-[48px]">
                  International Legal Experience Across the United States and
                  Brazil
                </h2>

                <div
                  className="mt-6 h-[3px] w-16 bg-[#d39a3c]"
                  aria-hidden="true"
                />

                <p className="mt-7 text-[16px] leading-8 text-[#66717c]">
                  With nearly 20 years in practice, Ana Clara Alves Vogler is
                  an experienced international attorney licensed to practice
                  law in California and Brazil.
                </p>

                <p className="mt-5 text-[16px] leading-8 text-[#66717c]">
                  She is an active member of the State Bar of California and
                  the Brazil Bar, Ordem dos Advogados do Brasil – RS, and
                  practices international family law, tax law, business law,
                  contracts law and immigration law related to family matters.
                </p>

                <p className="mt-5 text-[16px] leading-8 text-[#66717c]">
                  Ana Clara also assists Brazilian clients with estate
                  planning, premarital agreements, business organization and
                  cross-border legal matters involving the United States and
                  Brazil.
                </p>

                <p className="mt-5 text-[16px] leading-8 text-[#66717c]">
                  She has significant Brazilian tax and business appellate
                  experience and has argued cases before the Supreme Court of
                  Brazil.
                </p>

                <div className="mt-9 grid gap-8 md:grid-cols-2">
                  <div>
                    <div className="flex items-center gap-3">
                      <HiOutlineAcademicCap
                        className="text-[27px] text-[#d39a3c]"
                        aria-hidden="true"
                      />

                      <h3 className="font-serif text-[25px] text-[#061d34]">
                        Admissions and Education
                      </h3>
                    </div>

                    <ul className="mt-5 space-y-3">
                      {anaCredentials.map((credential) => (
                        <li
                          key={credential}
                          className="flex items-start gap-3 text-[14px] leading-6 text-[#66717c]"
                        >
                          <span
                            className="mt-[9px] h-[6px] w-[6px] shrink-0 bg-[#d39a3c]"
                            aria-hidden="true"
                          />

                          {credential}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="flex items-center gap-3">
                      <HiBriefcase
                        className="text-[27px] text-[#d39a3c]"
                        aria-hidden="true"
                      />

                      <h3 className="font-serif text-[25px] text-[#061d34]">
                        Practice Areas
                      </h3>
                    </div>

                    <ul className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-1">
                      {anaPracticeAreas.map((practiceArea) => (
                        <li
                          key={practiceArea}
                          className="flex items-start gap-3 text-[14px] leading-6 text-[#66717c]"
                        >
                          <span
                            className="mt-[9px] h-[6px] w-[6px] shrink-0 bg-[#d39a3c]"
                            aria-hidden="true"
                          />

                          {practiceArea}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Link
                  to="/contact"
                  className="mt-10 inline-flex min-h-[52px] items-center justify-center gap-4 bg-[#061d34] px-8 text-[13px] font-bold uppercase tracking-[0.06em] text-white transition-colors duration-200 hover:bg-[#d39a3c] hover:text-[#061d34]"
                >
                  Schedule a Consultation

                  <HiArrowRight
                    className="text-lg"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <div className="relative order-1 overflow-hidden bg-[#e4e0d9] lg:order-2">
                <img
                  src="/images/team/ana-clara-vogler.png"
                  alt="Ana Clara Alves Vogler, Attorney at Law"
                  className="h-[620px] w-full object-cover object-top"
                />

                <div
                  className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061d34] via-[#061d34]/85 to-transparent px-8 pb-8 pt-28"
                  aria-hidden="true"
                />

                <div className="absolute bottom-8 left-8 right-8">
                  <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
                    Attorney at Law
                  </p>

                  <h2 className="mt-2 font-serif text-[36px] leading-tight text-white">
                    Ana Clara Alves Vogler
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-20 sm:py-24 lg:py-28">
          <div className="mx-auto w-full max-w-[1500px] px-6 sm:px-8 lg:px-10 xl:px-12">
            <div className="mx-auto max-w-[800px] text-center">
              <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
                Our Approach
              </p>

              <h2 className="mt-4 font-serif text-[40px] leading-[1.12] tracking-[-0.02em] text-[#061d34] sm:text-[48px]">
                Professional Experience With Personal Attention
              </h2>

              <div
                className="mx-auto mt-6 h-[3px] w-16 bg-[#d39a3c]"
                aria-hidden="true"
              />

              <p className="mt-7 text-[16px] leading-8 text-[#66717c]">
                Our attorneys combine experience, careful preparation and
                direct communication to provide legal strategies designed
                around each client’s goals.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {teamValues.map((value) => {
                const Icon = value.icon;

                return (
                  <article
                    key={value.title}
                    className="border border-[#ded8ce] bg-[#f7f5f1] px-8 py-9 transition duration-300 hover:-translate-y-1 hover:border-[#d39a3c] hover:shadow-xl"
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
              Contact Our Attorneys
            </p>

            <h2 className="mt-5 max-w-[900px] font-serif text-[42px] leading-[1.12] tracking-[-0.02em] text-white sm:text-[52px]">
              Let’s Discuss Your Legal Matter
            </h2>

            <p className="mt-7 max-w-[720px] text-[17px] leading-8 text-white/75">
              Schedule a consultation with Vogler Law Offices and receive
              personalized guidance about your legal options.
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