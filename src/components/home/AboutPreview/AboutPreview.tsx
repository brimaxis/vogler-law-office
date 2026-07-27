import {
  HiArrowRight,
  HiCheckCircle,
} from "react-icons/hi";
import { Link } from "react-router-dom";

const highlights = [
  "Personalized legal strategies",
  "International and multilingual perspective",
  "Clear and responsive communication",
  "Commitment to every client's goals",
];

export default function AboutPreview() {
  return (
    <section className="overflow-hidden bg-white">
      <div className="mx-auto grid w-full max-w-[1920px] lg:grid-cols-2">
        <div className="relative min-h-[520px] overflow-hidden lg:min-h-[680px]">
          <img
            src="/images/home/about-vogler-law.jpg"
            alt="Vogler Law Offices legal team"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div
            className="absolute inset-0 bg-gradient-to-t from-[#061d34]/55 via-transparent to-transparent"
            aria-hidden="true"
          />

          <div className="absolute bottom-8 left-6 right-6 bg-[#061d34] px-7 py-7 sm:bottom-10 sm:left-10 sm:right-auto sm:max-w-[360px] sm:px-9">
            <p className="font-serif text-[29px] leading-[1.18] text-white">
              Experience guided by integrity and personal commitment.
            </p>

            <div
              className="mt-5 h-[3px] w-14 bg-[#d39a3c]"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="flex items-center bg-white px-6 py-20 sm:px-10 lg:px-14 lg:py-24 xl:px-20 2xl:pr-[calc((100vw-1600px)/2+48px)]">
          <div className="w-full max-w-[650px]">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
              About Vogler Law Offices
            </p>

            <h2 className="mt-4 font-serif text-[40px] leading-[1.12] tracking-[-0.02em] text-[#061d34] sm:text-[48px]">
              Legal Experience With a Personal Approach
            </h2>

            <div
              className="mt-6 h-[3px] w-16 bg-[#d39a3c]"
              aria-hidden="true"
            />

            <p className="mt-7 text-[17px] leading-8 text-[#455361]">
              Vogler Law Offices, PC provides thoughtful and strategic
              legal guidance to individuals, families and businesses
              across California, Washington State and Brazil.
            </p>

            <p className="mt-5 text-[16px] leading-8 text-[#66717c]">
              We understand that every legal matter is personal. Our
              approach combines professional experience, careful
              attention and practical solutions tailored to each
              client’s unique needs and objectives.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {highlights.map((highlight) => (
                <div
                  key={highlight}
                  className="flex items-start gap-3"
                >
                  <HiCheckCircle
                    className="mt-1 shrink-0 text-[21px] text-[#d39a3c]"
                    aria-hidden="true"
                  />

                  <span className="text-[15px] font-semibold leading-6 text-[#061d34]">
                    {highlight}
                  </span>
                </div>
              ))}
            </div>

            <Link
              to="/about"
              className="mt-10 inline-flex min-h-[52px] items-center justify-center gap-4 bg-[#061d34] px-8 text-[13px] font-bold uppercase tracking-[0.05em] text-white transition-colors duration-200 hover:bg-[#d39a3c] hover:text-[#061d34]"
            >
              Learn More About Us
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