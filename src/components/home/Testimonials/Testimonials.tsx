import { HiStar } from "react-icons/hi";

const testimonials = [
  {
    quote:
      "The entire process was handled professionally from beginning to end. Every question was answered promptly and clearly.",
    name: "Client",
    matter: "Business Law",
  },
  {
    quote:
      "Excellent legal guidance with genuine care. I always felt informed and confident throughout my case.",
    name: "Client",
    matter: "Estate Planning",
  },
  {
    quote:
      "Professional, responsive and extremely knowledgeable. I highly recommend Vogler Law Offices.",
    name: "Client",
    matter: "Civil Litigation",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#f7f5f1] py-24">
      <div className="mx-auto max-w-[1500px] px-6 lg:px-10">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-[#d39a3c] uppercase tracking-[0.18em] text-sm font-bold">
            Testimonials
          </p>

          <h2 className="mt-4 font-serif text-5xl text-[#061d34]">
            What Our Clients Say
          </h2>

          <div className="mx-auto mt-6 h-[3px] w-16 bg-[#d39a3c]" />

          <p className="mt-6 text-[#56606b] leading-8">
            Building long-term relationships through trust,
            professionalism and personalized legal representation.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {testimonials.map((item) => (
            <article
              key={item.quote}
              className="rounded bg-white p-10 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex gap-1 text-[#d39a3c]">
                {[...Array(5)].map((_, index) => (
                  <HiStar key={index} className="text-xl" />
                ))}
              </div>

              <p className="mt-6 text-[17px] leading-8 text-[#4d5965] italic">
                "{item.quote}"
              </p>

              <div className="mt-8 border-t pt-6">
                <p className="font-semibold text-[#061d34]">
                  {item.name}
                </p>

                <p className="text-sm uppercase tracking-wider text-[#8b949d]">
                  {item.matter}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}