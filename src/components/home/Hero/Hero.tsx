import { HiArrowRight } from "react-icons/hi";
import { HiGlobeAmericas, HiMapPin } from "react-icons/hi2";
import { Link } from "react-router-dom";

const jurisdictions = [
  {
    label: "California",
    icon: "pin",
  },
  {
    label: "Washington State",
    icon: "pin",
  },
  {
    label: "Brazil",
    icon: "globe",
  },
];

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative min-h-[600px] w-full">
        <img
          src="/images/hero/hero-vogler-law-office.jpg"
          alt="Golden Gate Bridge and San Francisco skyline"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div
          className="absolute inset-0 bg-gradient-to-r from-[#f6f4ef]/98 via-[#f6f4ef]/88 to-[#f6f4ef]/5"
          aria-hidden="true"
        />

        <div
          className="absolute inset-0 bg-gradient-to-t from-[#061d34]/5 via-transparent to-white/5"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex min-h-[600px] w-full max-w-[1920px] items-center px-6 py-16 sm:px-10 lg:px-16 xl:px-[4.4vw]">
          <div className="w-full max-w-[760px]">
            <div className="mb-5 flex items-center gap-4">
              <span className="h-px w-6 bg-[#d89a2b]" />
              <span className="text-[17px] font-medium uppercase tracking-[0.08em] text-[#d89a2b] sm:text-[19px]">
                A Boutique Law Firm
              </span>
              <span className="h-px w-20 bg-[#d89a2b]" />
            </div>

            <h1 className="font-serif text-[52px] leading-[0.98] tracking-[-0.03em] text-[#061d34] sm:text-[68px] lg:text-[78px] xl:text-[84px]">
              Legal Guidance.
              <span className="mt-3 block">
                <span className="italic text-[#d89a2b]">Personal</span>{" "}
                Commitment.
              </span>
            </h1>

            <div className="mt-7 h-[2px] w-16 bg-[#d89a2b]" aria-hidden="true" />

            <p className="mt-7 max-w-[610px] text-[17px] leading-[1.85] text-[#0a1e39] sm:text-[19px]">
              Providing exceptional legal services in California, Washington
              State and Brazil with a personalized approach focused on your
              goals and your future.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex min-h-[56px] items-center justify-center gap-4 bg-[#d9a130] px-8 text-[14px] font-bold uppercase tracking-[0.02em] text-[#061d34] transition-colors duration-200 hover:bg-[#e2ad43]"
              >
                Contact Us
                <HiArrowRight className="text-xl" aria-hidden="true" />
              </Link>

              <Link
                to="/practice-areas"
                className="inline-flex min-h-[56px] items-center justify-center border border-[#29415f] bg-white/10 px-8 text-[14px] font-bold uppercase tracking-[0.02em] text-[#061d34] transition-colors duration-200 hover:border-[#d9a130] hover:bg-[#d9a130]"
              >
                Our Practice Areas
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-y-4">
              {jurisdictions.map((jurisdiction, index) => (
                <div key={jurisdiction.label} className="flex items-center">
                  <div className="flex items-center gap-3">
                    {jurisdiction.icon === "globe" ? (
                      <HiGlobeAmericas
                        className="text-[25px] text-[#d89a2b]"
                        aria-hidden="true"
                      />
                    ) : (
                      <HiMapPin
                        className="text-[25px] text-[#d89a2b]"
                        aria-hidden="true"
                      />
                    )}

                    <span className="text-[15px] font-medium text-[#0a1e39] sm:text-[16px]">
                      {jurisdiction.label}
                    </span>
                  </div>

                  {index < jurisdictions.length - 1 && (
                    <span
                      className="mx-5 h-7 w-px bg-[#0a1e39]/55"
                      aria-hidden="true"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
