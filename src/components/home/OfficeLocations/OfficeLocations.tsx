import {
  HiArrowRight,
  HiGlobeAlt,
  HiLocationMarker,
} from "react-icons/hi";
import { Link } from "react-router-dom";

const locations = [
  {
    title: "California",
    description:
      "Legal guidance for individuals, families and businesses throughout California.",
    icon: HiLocationMarker,
  },
  {
    title: "Washington State",
    description:
      "Professional legal support for clients with matters connected to Washington State.",
    icon: HiLocationMarker,
  },
  {
    title: "Brazil",
    description:
      "Assistance for clients with legal matters involving Brazil and international coordination.",
    icon: HiGlobeAlt,
  },
];

export default function OfficeLocations() {
  return (
    <section className="bg-[#f7f5f1] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[1500px] px-6 sm:px-8 lg:px-10 xl:px-12">
        <div className="mx-auto max-w-[780px] text-center">
          <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
            Locations Served
          </p>

          <h2 className="mt-4 font-serif text-[40px] leading-[1.12] tracking-[-0.02em] text-[#061d34] sm:text-[48px]">
            Legal Support Across Multiple Jurisdictions
          </h2>

          <div
            className="mx-auto mt-6 h-[3px] w-16 bg-[#d39a3c]"
            aria-hidden="true"
          />

          <p className="mt-7 text-[16px] leading-8 text-[#66717c]">
            Vogler Law Offices serves clients with legal needs connected
            to California, Washington State and Brazil, providing
            thoughtful guidance and clear communication at every stage.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {locations.map((location) => {
            const Icon = location.icon;

            return (
              <article
                key={location.title}
                className="group border border-[#ded8ce] bg-white px-8 py-10 transition duration-300 hover:-translate-y-1 hover:border-[#d39a3c] hover:shadow-xl"
              >
                <div className="flex h-16 w-16 items-center justify-center bg-[#061d34] text-[30px] text-[#d39a3c]">
                  <Icon aria-hidden="true" />
                </div>

                <h3 className="mt-7 font-serif text-[29px] text-[#061d34]">
                  {location.title}
                </h3>

                <p className="mt-4 text-[15px] leading-7 text-[#66717c]">
                  {location.description}
                </p>

                <Link
                  to="/contact"
                  className="mt-7 inline-flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.08em] text-[#061d34] transition-colors duration-200 hover:text-[#d39a3c]"
                >
                  Contact the Office

                  <HiArrowRight
                    className="text-lg"
                    aria-hidden="true"
                  />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}