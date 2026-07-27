import { HiArrowRight } from "react-icons/hi";
import { Link } from "react-router-dom";

const jurisdictions = [
  {
    label: "United States",
    image: "/images/flags/usa.png",
  },
  {
    label: "California",
    image: "/images/flags/california.png",
  },
  {
    label: "Brazil",
    image: "/images/flags/brazil.png",
  },
];

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#061d34]">
      <div className="mx-auto grid min-h-[560px] w-full max-w-[1920px] lg:grid-cols-[43%_57%]">
        <div className="relative z-20 flex items-center bg-[#061d34] px-6 py-14 sm:px-10 lg:px-12 xl:px-16 2xl:pl-[calc((100vw-1600px)/2+48px)]">
          <div className="w-full max-w-[590px]">
            <div className="mb-7 flex flex-wrap items-center gap-5">
              {jurisdictions.map((jurisdiction) => (
                <div
                  key={jurisdiction.label}
                  className="flex items-center gap-2"
                >
                  <div className="flex h-[34px] w-[50px] items-center justify-center overflow-hidden border border-white/20 bg-white">
                    <img
                      src={jurisdiction.image}
                      alt={`${jurisdiction.label} flag`}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-white/90">
                    {jurisdiction.label}
                  </span>
                </div>
              ))}
            </div>

            <h1 className="font-serif text-[48px] leading-[1.02] tracking-[-0.025em] text-white sm:text-[56px] lg:text-[58px]">
              Legal Guidance.

              <span className="mt-1 block text-[#d39a3c]">
                Personal
              </span>

              <span className="block text-[#d39a3c]">
                Commitment.
              </span>
            </h1>

            <p className="mt-6 max-w-[545px] text-[16px] leading-[1.8] text-white/90">
              Providing exceptional legal services in California,
              Washington State and Brazil with a personalized approach
              focused on your goals and your future.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="inline-flex min-h-[52px] items-center justify-center gap-4 bg-[#d39a3c] px-8 text-[13px] font-bold uppercase tracking-[0.04em] text-[#061d34] transition-colors duration-200 hover:bg-[#e2aa4c]"
              >
                Free Consultation

                <HiArrowRight
                  className="text-lg"
                  aria-hidden="true"
                />
              </Link>

              <Link
                to="/practice-areas"
                className="inline-flex min-h-[52px] items-center justify-center border border-white/50 px-8 text-[13px] font-bold uppercase tracking-[0.04em] text-white transition-colors duration-200 hover:border-[#d39a3c] hover:bg-[#d39a3c] hover:text-[#061d34]"
              >
                Our Practice Areas
              </Link>
            </div>
          </div>
        </div>

        <div className="relative min-h-[440px] overflow-hidden lg:min-h-[560px]">
          <img
            src="/images/hero/hero-vogler-law-office.jpg"
            alt="Golden Gate Bridge and San Francisco skyline"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          <div
            className="absolute inset-0 bg-gradient-to-r from-[#061d34]/45 via-[#061d34]/10 to-transparent"
            aria-hidden="true"
          />

          <div
            className="absolute inset-y-[-15%] left-[-95px] hidden w-[190px] -skew-x-[24deg] bg-[#061d34] lg:block"
            aria-hidden="true"
          />

          <div
            className="absolute left-[-1px] top-0 hidden h-[110px] w-[5px] -skew-x-[24deg] bg-[#d39a3c] lg:block"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}