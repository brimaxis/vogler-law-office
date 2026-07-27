import { useState } from "react";
import {
  HiChevronDown,
  HiOutlineQuestionMarkCircle,
} from "react-icons/hi";
import { Link } from "react-router-dom";

import Footer from "../../components/layout/Footer/Footer";

const questions = [
  {
    question: "What should I bring to my first consultation?",
    answer:
      "Bring relevant court papers, contracts, government notices, correspondence, identification and a written timeline of important events. Organizing your questions before the meeting can also help.",
  },
  {
    question: "Does Vogler Law Offices offer virtual consultations?",
    answer:
      "Virtual consultations may be available for clients who cannot visit the office or who are located outside the immediate service area.",
  },
  {
    question: "Can the firm assist with legal matters involving Brazil?",
    answer:
      "The firm assists with selected cross-border matters involving the United States and Brazil, including international family law, business, tax, contracts and estate-planning concerns.",
  },
  {
    question: "How long will my legal matter take?",
    answer:
      "The timeline depends on the type of case, the facts, court schedules, government processing times and whether the parties can reach an agreement.",
  },
  {
    question: "Is information shared with the firm confidential?",
    answer:
      "Legal matters are handled with professionalism and discretion. Do not send highly sensitive information through a general website form before the firm confirms how it should be submitted.",
  },
  {
    question: "How are legal fees determined?",
    answer:
      "Fees depend on the type and complexity of the legal matter, the work required and the fee arrangement discussed during the consultation.",
  },
  {
    question: "Does submitting the contact form create an attorney-client relationship?",
    answer:
      "No. Submitting a contact form or receiving general information does not by itself establish an attorney-client relationship.",
  },
  {
    question: "How do I know which practice area applies to my situation?",
    answer:
      "During an initial consultation, the firm can review the general circumstances and identify the legal area and possible next steps.",
  },
];

export default function ResourcesFaqPage() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);

  return (
    <>
      <main>
        <section className="bg-[#061d34]">
          <div className="mx-auto w-full max-w-[1500px] px-6 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28 xl:px-12">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
              Resources
            </p>

            <h1 className="mt-5 max-w-[1000px] font-serif text-[48px] leading-[1.05] text-white sm:text-[60px] lg:text-[70px]">
              Frequently Asked Questions
            </h1>

            <div className="mt-7 h-[3px] w-20 bg-[#d39a3c]" />

            <p className="mt-8 max-w-[800px] text-[18px] leading-8 text-white/80">
              Find general answers about consultations, legal services,
              confidentiality and working with Vogler Law Offices.
            </p>
          </div>
        </section>

        <section className="bg-[#f7f5f1] py-20 sm:py-24 lg:py-28">
          <div className="mx-auto w-full max-w-[1100px] px-6 sm:px-8 lg:px-10">
            <div className="mb-12 text-center">
              <HiOutlineQuestionMarkCircle
                className="mx-auto text-[52px] text-[#d39a3c]"
                aria-hidden="true"
              />

              <h2 className="mt-5 font-serif text-[40px] text-[#061d34] sm:text-[48px]">
                Common Questions
              </h2>
            </div>

            <div className="space-y-4">
              {questions.map((item, index) => {
                const isOpen = openQuestion === index;

                return (
                  <article
                    key={item.question}
                    className="border border-[#ded8ce] bg-white"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenQuestion(isOpen ? null : index)
                      }
                      className="flex w-full items-center justify-between gap-6 px-6 py-6 text-left sm:px-8"
                      aria-expanded={isOpen}
                    >
                      <span className="font-serif text-[22px] leading-tight text-[#061d34] sm:text-[25px]">
                        {item.question}
                      </span>

                      <HiChevronDown
                        className={[
                          "shrink-0 text-[24px] text-[#d39a3c] transition-transform duration-200",
                          isOpen ? "rotate-180" : "",
                        ].join(" ")}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      className={[
                        "grid transition-all duration-300",
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0",
                      ].join(" ")}
                    >
                      <div className="overflow-hidden">
                        <p className="border-t border-[#e5e0d7] px-6 py-6 text-[15px] leading-8 text-[#66717c] sm:px-8">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-12 text-center">
              <Link
                to="/resources"
                className="inline-flex min-h-[52px] items-center justify-center border border-[#061d34] px-8 text-[13px] font-bold uppercase tracking-[0.07em] text-[#061d34] transition-colors hover:bg-[#061d34] hover:text-white"
              >
                Return to All Resources
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-[#061d34] py-20 text-center sm:py-24">
          <div className="mx-auto max-w-[900px] px-6">
            <h2 className="font-serif text-[42px] leading-tight text-white sm:text-[52px]">
              Didn’t Find the Answer You Need?
            </h2>

            <p className="mt-6 text-[17px] leading-8 text-white/75">
              Contact the firm to discuss your specific legal questions and
              available next steps.
            </p>

            <Link
              to="/contact"
              className="mt-9 inline-flex min-h-[54px] items-center justify-center bg-[#d39a3c] px-9 text-[13px] font-bold uppercase tracking-[0.07em] text-[#061d34]"
            >
              Contact the Firm
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}