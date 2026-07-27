import {
  HiArrowRight,
  HiGlobeAlt,
  HiLocationMarker,
  HiOutlineScale,
  HiShieldCheck,
  HiUserGroup,
} from "react-icons/hi";
import { Link } from "react-router-dom";

const features = [
  {
    title: "Trusted Counsel",
    description:
      "Client-focused guidance tailored to your needs.",
    icon: HiShieldCheck,
  },
  {
    title: "Personalized Service",
    description:
      "A boutique approach with personal attention.",
    icon: HiUserGroup,
  },
  {
    title: "Multi-Jurisdiction Experience",
    description:
      "California, Washington State and Brazil.",
    icon: HiOutlineScale,
  },
  {
    title: "Bilingual Representation",
    description:
      "Services in English, Portuguese and Spanish.",
    icon: HiGlobeAlt,
  },
];

export default function Hero() {
  return (
    <section className="w-full overflow-hidden bg-[#061d34]">
      <div className="relative min-h-[660px] w-full">
        <div className="absolute inset-y-0 right-0 w-full lg:w-[58%]">
          <img
            src="/images/hero/hero-vogler-law-office.jpg"
            alt="City skyline representing legal services in California, Washington State and Brazil"
            className="h-full w-full object-cover object-center"
          />

          <div
            className="absolute inset-0 bg-[#061d34]/55 lg:hidden"
            aria-hidden="true"
          />
        </div>

        <div
          className="absolute inset-y-0 left-0 z-10 hidden w-[56%] bg-[#061d34] lg:block"
          style={{
            clipPath: "polygon(0 0, 84% 0, 100% 100%, 0 100%)",
          }}
          aria-hidden="true"
        />

        <div
          className="absolute inset-y-0 left-[47.2%] z-20 hidden w-[4px] origin-top rotate-[24deg] bg-[#dca23c] lg:block"
          aria-hidden="true"
        />

        <div className="relative z-30 mx-auto flex min-h-[660px] w-full max-w-[1600px] items-center px-6 py-16 sm:px-8 lg:px-10 xl:px-12">
          <div className="max-w-[700px] lg:w-[45%]">
            <div className="flex items-center gap-5">
              <p className="text-[14px] font-bold uppercase tracking-[0.24em] text-[#dca23c]">
                A Boutique Law Firm
              </p>

              <span
                className="hidden h-[2px] w-24 bg-[#dca23c] sm:block"
                aria-hidden="true"
              />
            </div>

            <h1 className="mt-8 font-serif text-[58px] leading-[1.03] tracking-[-0.025em] text-white sm:text-[70px] xl:text-[82px]">
              Legal Guidance.
              <span className="mt-2 block">
                <span className="italic text-[#dca23c]">
                  Personal
                </span>{" "}
                Commitment.
              </span>
            </h1>

            <p className="mt-8 max-w-[630px] text-[18px] leading-9 text-white/80">
              Providing exceptional legal services in California,
              Washington State and Brazil with a personalized approach
              focused on your goals and your future.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex min-h-[58px] items-center justify-center gap-5 bg-[#dca23c] px-8 text-[13px] font-bold uppercase tracking-[0.05em] text-[#061d34] transition-colors duration-200 hover:bg-white"
              >
                Free Consultation

                <HiArrowRight
                  className="text-[19px]"
                  aria-hidden="true"
                />
              </Link>

              <Link
                to="/practice-areas"
                className="inline-flex min-h-[58px] items-center justify-center border border-white/70 px-8 text-[13px] font-bold uppercase tracking-[0.05em] text-white transition-colors duration-200 hover:border-[#dca23c] hover:text-[#dca23c]"
              >
                Our Practice Areas
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <div className="flex items-center gap-3 text-[15px] font-semibold text-white">
                <HiLocationMarker
                  className="text-[25px] text-[#dca23c]"
                  aria-hidden="true"
                />
                California
              </div>

              <span
                className="hidden h-8 w-px bg-white/20 sm:block"
                aria-hidden="true"
              />

              <div className="flex items-center gap-3 text-[15px] font-semibold text-white">
                <HiLocationMarker
                  className="text-[25px] text-[#dca23c]"
                  aria-hidden="true"
                />
                Washington State
              </div>

              <span
                className="hidden h-8 w-px bg-white/20 sm:block"
                aria-hidden="true"
              />

              <div className="flex items-center gap-3 text-[15px] font-semibold text-white">
                <HiGlobeAlt
                  className="text-[25px] text-[#dca23c]"
                  aria-hidden="true"
                />
                Brazil
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full border-y border-[#dca23c]/40 bg-[#061d34]">
        <div className="grid w-full md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className={[
                  "flex min-h-[190px] items-center gap-7 px-8 py-8 sm:px-10 xl:px-12",
                  index !== features.length - 1
                    ? "border-b border-white/10 xl:border-b-0 xl:border-r"
                    : "",
                  index === 1
                    ? "md:border-b-0 xl:border-r"
                    : "",
                ].join(" ")}
              >
                <Icon
                  className="shrink-0 text-[58px] text-[#dca23c]"
                  aria-hidden="true"
                />

                <div>
                  <h2 className="font-serif text-[25px] leading-tight text-white">
                    {feature.title}
                  </h2>

                  <p className="mt-3 text-[15px] leading-7 text-white/70">
                    {feature.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
