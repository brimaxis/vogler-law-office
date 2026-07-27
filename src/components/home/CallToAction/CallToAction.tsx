import { HiArrowRight, HiOutlinePhone } from "react-icons/hi";
import { Link } from "react-router-dom";

export default function CallToAction() {
  return (
    <section className="relative overflow-hidden bg-[#061d34]">
      <div
        className="absolute inset-0 opacity-[0.08]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      <div className="relative mx-auto flex max-w-[1600px] flex-col items-center px-6 py-24 text-center lg:px-10">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
          Schedule Your Consultation
        </p>

        <h2 className="mt-5 max-w-4xl font-serif text-[44px] leading-tight text-white sm:text-[56px]">
          Trusted Legal Guidance Starts With a Conversation
        </h2>

        <p className="mt-8 max-w-3xl text-[18px] leading-8 text-white/80">
          Whether you need legal advice, representation or simply want
          to understand your options, we are here to help with
          personalized guidance and practical legal solutions.
        </p>

        <div className="mt-12 flex flex-col gap-5 sm:flex-row">
          <Link
            to="/contact"
            className="inline-flex min-h-[56px] items-center justify-center gap-3 bg-[#d39a3c] px-9 text-sm font-bold uppercase tracking-wide text-[#061d34] transition duration-300 hover:bg-[#e5ad47]"
          >
            Schedule Consultation

            <HiArrowRight className="text-lg" />
          </Link>

          <a
            href="tel:+10000000000"
            className="inline-flex min-h-[56px] items-center justify-center gap-3 border border-white/30 px-9 text-sm font-bold uppercase tracking-wide text-white transition duration-300 hover:border-[#d39a3c] hover:bg-[#d39a3c] hover:text-[#061d34]"
          >
            <HiOutlinePhone className="text-lg" />

            Call Our Office
          </a>
        </div>
      </div>
    </section>
  );
}