import {
  HiArrowRight,
  HiCheckCircle,
  HiGlobeAlt,
  HiLocationMarker,
} from "react-icons/hi";
import { Link } from "react-router-dom";

const credentials = [
  "Personalized legal representation",
  "Multilingual and international perspective",
  "Serving clients in California, Washington State and Brazil",
  "Clear communication throughout every legal matter",
];

export default function AttorneyProfile() {
  return (
    <section className="overflow-hidden bg-white">
      <div className="mx-auto grid w-full max-w-[1920px] lg:grid-cols-[48%_52%]">
        <div className="relative min-h-[520px] overflow-hidden bg-[#e8e5df] lg:min-h-[700px]">
          <img
            src="/images/team/attorney-portrait.jpg"
            alt="Attorney at Vogler Law Offices"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          <div
            className="absolute inset-0 bg-gradient-to-t from-[#061d34]/55 via-transparent to-transparent"
            aria-hidden="true"
          />

          <div className="absolute bottom-0 right-0 bg-[#d39a3c] px-8 py-7 sm:px-10">
            <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#061d34]">
              Dedicated Legal Counsel
            </p>

            <p className="mt-2 font-serif text-[26px] leading-tight text-[#061d34]">
              Professional Experience.
              <span className="block">Personal Attention.</span>
            </p>
          </div>
        </div>

        <div className="flex items-center px-6 py-20 sm:px-10 lg:px-14 lg:py-24 xl:px-20 2xl:pr-[calc((100vw-1600px)/2+48px)]">
          <div className="w-full max-w-[680px]">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
              Attorney Profile
            </p>

            <h2 className="mt-4 font-serif text-[40px] leading-[1.12] tracking-[-0.02em] text-[#061d34] sm:text-[48px]">
              Strategic Counsel With a Personal Commitment
            </h2>

            <div
              className="mt-6 h-[3px] w-16 bg-[#d39a3c]"
              aria-hidden="true"
            />

            <p className="mt-7 text-[17px] leading-8 text-[#455361]">
              Vogler Law Offices provides experienced and thoughtful
              legal guidance focused on understanding each client’s
              circumstances, concerns and long-term goals.
            </p>

            <p className="mt-5 text-[16px] leading-8 text-[#66717c]">
              Every matter is approached with careful preparation,
              practical strategy and direct communication. Clients
              receive personal attention and legal solutions designed
              around their individual needs.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {credentials.map((credential) => (
                <div
                  key={credential}
                  className="flex items-start gap-3"
                >
                  <HiCheckCircle
                    className="mt-1 shrink-0 text-[21px] text-[#d39a3c]"
                    aria-hidden="true"
                  />

                  <span className="text-[15px] font-semibold leading-6 text-[#061d34]">
                    {credential}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <div className="flex items-center gap-3 border border-[#d9d4ca] px-5 py-4">
                <HiLocationMarker
                  className="text-[22px] text-[#d39a3c]"
                  aria-hidden="true"
                />

                <span className="text-[13px] font-bold uppercase tracking-[0.05em] text-[#061d34]">
                  United States
                </span>
              </div>

              <div className="flex items-center gap-3 border border-[#d9d4ca] px-5 py-4">
                <HiGlobeAlt
                  className="text-[22px] text-[#d39a3c]"
                  aria-hidden="true"
                />

                <span className="text-[13px] font-bold uppercase tracking-[0.05em] text-[#061d34]">
                  Brazil
                </span>
              </div>
            </div>

            <Link
              to="/team"
              className="mt-10 inline-flex min-h-[52px] items-center justify-center gap-4 bg-[#061d34] px-8 text-[13px] font-bold uppercase tracking-[0.05em] text-white transition-colors duration-200 hover:bg-[#d39a3c] hover:text-[#061d34]"
            >
              Meet Our Attorney

              <HiArrowRight
                className="text-lg"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}