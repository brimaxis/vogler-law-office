import {
  HiArrowRight,
  HiChatAlt2,
  HiGlobeAlt,
  HiOutlineScale,
  HiShieldCheck,
  HiStar,
} from "react-icons/hi";
import { Link } from "react-router-dom";

import Footer from "../../components/layout/Footer/Footer";

const testimonials = [
  {
    quote:
      "The Vogler Law Offices provided exceptional guidance during a very difficult time. Their compassion, professionalism and attention to detail made all the difference.",
    client: "S.C.",
    location: "California",
    category: "Family Law",
  },
  {
    quote:
      "Michael and Ana Clara are outstanding attorneys. They truly care about their clients, explain every step clearly and deliver results with integrity.",
    client: "J.M.",
    location: "Washington State",
    category: "Legal Representation",
  },
  {
    quote:
      "Their knowledge of both United States and Brazilian law was invaluable to our business. We received practical advice and excellent cross-border support.",
    client: "R.A.",
    location: "São Paulo, Brazil",
    category: "International Business Law",
  },
  {
    quote:
      "The firm treated my case with respect and urgency. I always felt informed, supported and confident that my matter was being handled carefully.",
    client: "M.T.",
    location: "California",
    category: "Civil Litigation",
  },
  {
    quote:
      "Vogler Law Offices helped my family understand a complicated immigration matter. Their explanations were clear and their communication was excellent.",
    client: "L.P.",
    location: "California",
    category: "Immigration Law",
  },
  {
    quote:
      "The estate planning process was organized, professional and much easier than I expected. Every question was answered with patience and clarity.",
    client: "D.R.",
    location: "Washington State",
    category: "Estate Planning",
  },
  {
    quote:
      "Ana Clara provided valuable guidance involving legal matters in Brazil and the United States. Her international experience made a real difference.",
    client: "C.F.",
    location: "Florida and Brazil",
    category: "Cross-Border Legal Matters",
  },
  {
    quote:
      "Michael was direct, prepared and highly professional. He understood the legal issues affecting military service members and protected my interests.",
    client: "A.B.",
    location: "California",
    category: "Military Law",
  },
  {
    quote:
      "From the first consultation, I felt listened to and respected. The firm created a practical strategy based on my situation and long-term goals.",
    client: "E.S.",
    location: "California",
    category: "Family Law",
  },
];

const trustPoints = [
  {
    title: "Personal Attention",
    description:
      "Clients receive direct communication and legal guidance tailored to their individual circumstances.",
    icon: HiChatAlt2,
  },
  {
    title: "Experienced Counsel",
    description:
      "The firm brings extensive experience across state, federal, military and international legal matters.",
    icon: HiOutlineScale,
  },
  {
    title: "Cross-Border Perspective",
    description:
      "Clients with legal matters involving the United States and Brazil receive knowledgeable international guidance.",
    icon: HiGlobeAlt,
  },
  {
    title: "Confidential Representation",
    description:
      "Every client matter is handled with professionalism, discretion and respect for sensitive information.",
    icon: HiShieldCheck,
  },
];

export default function TestimonialsPage() {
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
              Client Experiences
            </p>

            <h1 className="mt-5 max-w-[900px] font-serif text-[48px] leading-[1.05] tracking-[-0.025em] text-white sm:text-[60px] lg:text-[70px]">
              Trusted by Clients Across Borders
            </h1>

            <div
              className="mt-7 h-[3px] w-20 bg-[#d39a3c]"
              aria-hidden="true"
            />

            <p className="mt-8 max-w-[800px] text-[18px] leading-8 text-white/80">
              Read what clients have shared about their experience working with
              Vogler Law Offices and receiving personalized legal guidance.
            </p>
          </div>
        </section>

        <section className="bg-[#f7f5f1] py-20 sm:py-24 lg:py-28">
          <div className="mx-auto w-full max-w-[1500px] px-6 sm:px-8 lg:px-10 xl:px-12">
            <div className="mx-auto max-w-[800px] text-center">
              <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
                What Our Clients Say
              </p>

              <h2 className="mt-4 font-serif text-[40px] leading-[1.12] tracking-[-0.02em] text-[#061d34] sm:text-[48px]">
                Professional Guidance. Personal Commitment.
              </h2>

              <div
                className="mx-auto mt-6 h-[3px] w-16 bg-[#d39a3c]"
                aria-hidden="true"
              />

              <p className="mt-7 text-[16px] leading-8 text-[#66717c]">
                Every legal matter is different, but every client deserves
                clear communication, thoughtful preparation and respectful
                representation.
              </p>
            </div>

            <div className="mt-14 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
              {testimonials.map((testimonial) => (
                <article
                  key={`${testimonial.client}-${testimonial.category}`}
                  className="flex h-full flex-col border border-[#ded8ce] bg-white px-8 py-9 transition duration-300 hover:-translate-y-1 hover:border-[#d39a3c] hover:shadow-xl sm:px-9"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className="font-serif text-[58px] leading-none text-[#d39a3c]"
                      aria-hidden="true"
                    >
                      “
                    </div>

                    <div
                      className="flex items-center gap-1 text-[#d39a3c]"
                      aria-label="Five-star client review"
                    >
                      {Array.from({ length: 5 }).map((_, index) => (
                        <HiStar
                          key={index}
                          className="text-[18px]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>

                  <blockquote className="mt-5 flex-1">
                    <p className="font-serif text-[23px] leading-[1.55] text-[#061d34]">
                      {testimonial.quote}
                    </p>
                  </blockquote>

                  <div className="mt-8 border-t border-[#e5e0d7] pt-6">
                    <p className="text-[14px] font-bold uppercase tracking-[0.08em] text-[#061d34]">
                      {testimonial.client}
                    </p>

                    <p className="mt-2 text-[14px] text-[#66717c]">
                      {testimonial.location}
                    </p>

                    <p className="mt-3 text-[12px] font-bold uppercase tracking-[0.12em] text-[#d39a3c]">
                      {testimonial.category}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-20 sm:py-24 lg:py-28">
          <div className="mx-auto w-full max-w-[1500px] px-6 sm:px-8 lg:px-10 xl:px-12">
            <div className="mx-auto max-w-[800px] text-center">
              <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
                Why Clients Choose Us
              </p>

              <h2 className="mt-4 font-serif text-[40px] leading-[1.12] tracking-[-0.02em] text-[#061d34] sm:text-[48px]">
                Legal Representation Built on Trust
              </h2>

              <div
                className="mx-auto mt-6 h-[3px] w-16 bg-[#d39a3c]"
                aria-hidden="true"
              />

              <p className="mt-7 text-[16px] leading-8 text-[#66717c]">
                Vogler Law Offices combines legal experience with personal
                attention and clear communication throughout every client
                relationship.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {trustPoints.map((point) => {
                const Icon = point.icon;

                return (
                  <article
                    key={point.title}
                    className="border border-[#ded8ce] bg-[#f7f5f1] px-8 py-9 transition duration-300 hover:-translate-y-1 hover:border-[#d39a3c] hover:shadow-xl"
                  >
                    <div className="flex h-16 w-16 items-center justify-center bg-[#061d34] text-[30px] text-[#d39a3c]">
                      <Icon aria-hidden="true" />
                    </div>

                    <h3 className="mt-7 font-serif text-[26px] leading-tight text-[#061d34]">
                      {point.title}
                    </h3>

                    <p className="mt-4 text-[15px] leading-7 text-[#66717c]">
                      {point.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-[#f7f5f1] py-20 sm:py-24">
          <div className="mx-auto grid w-full max-w-[1500px] gap-10 px-6 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-center lg:px-10 xl:px-12">
            <div>
              <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
                Your Experience Matters
              </p>

              <h2 className="mt-4 max-w-[850px] font-serif text-[40px] leading-[1.12] tracking-[-0.02em] text-[#061d34] sm:text-[48px]">
                Every Client Deserves to Feel Informed and Supported
              </h2>

              <p className="mt-6 max-w-[780px] text-[16px] leading-8 text-[#66717c]">
                The firm is committed to providing honest communication,
                practical legal strategies and professional representation
                focused on each client’s needs and goals.
              </p>
            </div>

            <Link
              to="/about"
              className="inline-flex min-h-[54px] shrink-0 items-center justify-center gap-4 border border-[#061d34] px-8 text-[13px] font-bold uppercase tracking-[0.06em] text-[#061d34] transition-colors duration-200 hover:bg-[#061d34] hover:text-white"
            >
              About Our Firm

              <HiArrowRight
                className="text-lg"
                aria-hidden="true"
              />
            </Link>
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
              Let’s Discuss Your Case
            </p>

            <h2 className="mt-5 max-w-[900px] font-serif text-[42px] leading-[1.12] tracking-[-0.02em] text-white sm:text-[52px]">
              Personalized Legal Guidance Starts With a Conversation
            </h2>

            <p className="mt-7 max-w-[720px] text-[17px] leading-8 text-white/75">
              Contact Vogler Law Offices to discuss your legal matter and learn
              more about the options available to you.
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