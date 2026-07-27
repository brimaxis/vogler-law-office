import {
  HiChatAlt2,
  HiGlobeAlt,
  HiScale,
  HiShieldCheck,
} from "react-icons/hi";

const reasons = [
  {
    title: "Personalized Attention",
    description:
      "Every legal matter receives thoughtful attention, clear guidance and a strategy tailored to the client’s specific goals.",
    icon: HiChatAlt2,
  },
  {
    title: "International Perspective",
    description:
      "Experience serving clients with legal needs connected to California, Washington State, the United States and Brazil.",
    icon: HiGlobeAlt,
  },
  {
    title: "Trusted Legal Guidance",
    description:
      "Practical counsel grounded in integrity, careful analysis and a strong commitment to protecting every client’s interests.",
    icon: HiScale,
  },
  {
    title: "Clear Communication",
    description:
      "Clients receive responsive communication, straightforward explanations and consistent support throughout the legal process.",
    icon: HiShieldCheck,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-[#061d34] py-20 sm:py-24 lg:py-28">
      <div
        className="absolute inset-0 opacity-[0.05]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto w-full max-w-[1600px] px-6 sm:px-8 lg:px-10 xl:px-12">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
            Why Choose Vogler Law Offices
          </p>

          <h2 className="mt-4 font-serif text-[40px] leading-[1.12] tracking-[-0.02em] text-white sm:text-[48px]">
            Experience, Integrity and Personal Commitment
          </h2>

          <div
            className="mx-auto mt-5 h-[3px] w-16 bg-[#d39a3c]"
            aria-hidden="true"
          />

          <p className="mt-6 text-[16px] leading-7 text-white/75">
            Legal representation should feel clear, responsive and
            personal. Our approach is built around trust, practical
            solutions and a genuine commitment to every client.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {reasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <article
                key={reason.title}
                className="group border border-white/15 bg-white/[0.04] px-8 py-9 transition duration-300 hover:-translate-y-1 hover:border-[#d39a3c] hover:bg-white/[0.07]"
              >
                <div className="flex h-16 w-16 items-center justify-center border border-[#d39a3c] text-[30px] text-[#d39a3c] transition-colors duration-300 group-hover:bg-[#d39a3c] group-hover:text-[#061d34]">
                  <Icon aria-hidden="true" />
                </div>

                <h3 className="mt-7 font-serif text-[25px] leading-tight text-white">
                  {reason.title}
                </h3>

                <p className="mt-4 text-[15px] leading-7 text-white/70">
                  {reason.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}