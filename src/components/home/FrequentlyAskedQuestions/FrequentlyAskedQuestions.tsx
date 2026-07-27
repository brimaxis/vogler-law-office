import { useState } from "react";
import { HiChevronDown } from "react-icons/hi";

const questions = [
  {
    question: "How do I schedule an initial consultation?",
    answer:
      "You can request a consultation through the contact page. Provide a brief description of your legal matter and the office will follow up with the next available appointment options.",
  },
  {
    question: "What information should I prepare before contacting the office?",
    answer:
      "Prepare a short summary of your legal concern, important dates, the names of the parties involved and any relevant documents. This information helps the attorney understand the general nature of your matter.",
  },
  {
    question: "Does contacting the office create an attorney-client relationship?",
    answer:
      "No. Contacting the office or submitting an online form does not automatically create an attorney-client relationship. Representation begins only after the required review and written engagement agreement are completed.",
  },
  {
    question: "Does the firm assist clients with international matters?",
    answer:
      "The firm serves clients with legal needs connected to the United States and Brazil. The specific services available depend on the nature of the matter and the applicable jurisdiction.",
  },
  {
    question: "Are consultations available remotely?",
    answer:
      "Remote consultation options may be available depending on the legal matter, the client’s location and the attorney’s schedule.",
  },
];

export default function FrequentlyAskedQuestions() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleQuestion = (index: number) => {
    setOpenIndex((currentIndex) =>
      currentIndex === index ? null : index,
    );
  };

  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid w-full max-w-[1500px] gap-14 px-6 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-10 xl:px-12">
        <div>
          <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
            Frequently Asked Questions
          </p>

          <h2 className="mt-4 font-serif text-[40px] leading-[1.12] tracking-[-0.02em] text-[#061d34] sm:text-[48px]">
            Helpful Information Before You Contact Us
          </h2>

          <div
            className="mt-6 h-[3px] w-16 bg-[#d39a3c]"
            aria-hidden="true"
          />

          <p className="mt-7 max-w-[520px] text-[16px] leading-8 text-[#66717c]">
            These general answers can help you prepare for the first
            conversation with the office. Every legal matter is
            different and requires an individual review.
          </p>
        </div>

        <div className="border-t border-[#d8d4cc]">
          {questions.map((item, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <article
                key={item.question}
                className="border-b border-[#d8d4cc]"
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => toggleQuestion(index)}
                  className="flex w-full items-center justify-between gap-6 py-7 text-left"
                >
                  <span className="font-serif text-[22px] leading-7 text-[#061d34]">
                    {item.question}
                  </span>

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#d39a3c] text-[#d39a3c]">
                    <HiChevronDown
                      className={`text-[22px] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </button>

                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-all duration-300 ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[850px] pb-7 pr-12 text-[16px] leading-8 text-[#66717c]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}