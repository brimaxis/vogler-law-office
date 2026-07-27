import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  HiCheckCircle,
  HiChevronDown,
  HiExclamationCircle,
  HiLocationMarker,
  HiMail,
  HiPhone,
  HiUpload,
} from "react-icons/hi";

import Footer from "../../components/layout/Footer/Footer";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/xeeykydy";
const MAX_FILES = 5;
const MAX_FILE_SIZE = 10 * 1024 * 1024;

const acceptedFileTypes = [
  ".pdf",
  ".doc",
  ".docx",
  ".xls",
  ".xlsx",
  ".csv",
  ".jpg",
  ".jpeg",
  ".png",
  ".gif",
];

const services = [
  "Family Law",
  "Family Immigration",
  "Brazilian Business and Tax Law",
  "Estate Planning",
  "Premarital Agreement and Postmarital Agreement",
  "Other",
];

type SubmissionStatus =
  | "idle"
  | "submitting"
  | "success"
  | "error";

export default function ContactPage() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState("");
  const [submissionStatus, setSubmissionStatus] =
    useState<SubmissionStatus>("idle");
  const [submissionMessage, setSubmissionMessage] = useState("");

  const validateFiles = (files: File[]) => {
    if (files.length > MAX_FILES) {
      return `Please select no more than ${MAX_FILES} files.`;
    }

    const oversizedFile = files.find(
      (file) => file.size > MAX_FILE_SIZE,
    );

    if (oversizedFile) {
      return `${oversizedFile.name} is larger than 10 MB.`;
    }

    const invalidFile = files.find((file) => {
      const extension = `.${file.name
        .split(".")
        .pop()
        ?.toLowerCase()}`;

      return !acceptedFileTypes.includes(extension);
    });

    if (invalidFile) {
      return `${invalidFile.name} is not an accepted file type.`;
    }

    return "";
  };

  const updateSelectedFiles = (files: File[]) => {
    const validationError = validateFiles(files);

    if (validationError) {
      setSelectedFiles([]);
      setFileError(validationError);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      return;
    }

    setSelectedFiles(files);
    setFileError("");
  };

  const handleFileChange = (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const files = Array.from(event.target.files ?? []);
    updateSelectedFiles(files);
  };

  const handleDragOver = (
    event: React.DragEvent<HTMLLabelElement>,
  ) => {
    event.preventDefault();
  };

  const handleDrop = (
    event: React.DragEvent<HTMLLabelElement>,
  ) => {
    event.preventDefault();

    const files = Array.from(event.dataTransfer.files);
    updateSelectedFiles(files);
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    if (fileError) {
      setSubmissionStatus("error");
      setSubmissionMessage(
        "Please correct the document upload before submitting.",
      );
      return;
    }

    setSubmissionStatus("submitting");
    setSubmissionMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    selectedFiles.forEach((file) => {
      formData.append("documents", file);
    });

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("The form could not be submitted.");
      }

      form.reset();
      setSelectedFiles([]);
      setFileError("");

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      setSubmissionStatus("success");
      setSubmissionMessage(
        "Thank you. Your appointment request has been sent successfully.",
      );
    } catch {
      setSubmissionStatus("error");
      setSubmissionMessage(
        "Your request could not be sent. Please try again or contact the office directly.",
      );
    }
  };

  return (
    <>
      <main>
        <section className="relative overflow-hidden bg-[#061d34]">
          <div
            className="absolute inset-0 opacity-[0.06]"
            aria-hidden="true"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          <div className="relative mx-auto w-full max-w-[1500px] px-6 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28 xl:px-12">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
              Contact Vogler Law Offices
            </p>

            <h1 className="mt-5 max-w-[900px] font-serif text-[48px] leading-[1.05] tracking-[-0.025em] text-white sm:text-[60px] lg:text-[70px]">
              Schedule Your Consultation
            </h1>

            <div
              className="mt-7 h-[3px] w-20 bg-[#d39a3c]"
              aria-hidden="true"
            />

            <p className="mt-8 max-w-[820px] text-[18px] leading-8 text-white/80">
              Tell us about your legal matter and request an
              appointment with Vogler Law Offices, PC.
            </p>
          </div>
        </section>

        <section className="bg-[#f7f5f1] py-20 sm:py-24 lg:py-28">
          <div className="mx-auto grid w-full max-w-[1500px] gap-12 px-6 sm:px-8 lg:grid-cols-[0.72fr_1.28fr] lg:px-10 xl:px-12">
            <aside className="self-start">
              <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
                Contact Information
              </p>

              <h2 className="mt-4 font-serif text-[40px] leading-[1.12] tracking-[-0.02em] text-[#061d34] sm:text-[48px]">
                Let’s Discuss Your Legal Needs
              </h2>

              <div
                className="mt-6 h-[3px] w-16 bg-[#d39a3c]"
                aria-hidden="true"
              />

              <p className="mt-7 text-[16px] leading-8 text-[#66717c]">
                Complete the appointment form and provide as much
                information as possible. The office will review your
                request and contact you regarding the next steps.
              </p>

              <div className="mt-10 space-y-5">
                <div className="flex items-start gap-5 border border-[#ded8ce] bg-white px-6 py-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#061d34] text-[23px] text-[#d39a3c]">
                    <HiLocationMarker aria-hidden="true" />
                  </div>

                  <div>
                    <h3 className="text-[13px] font-bold uppercase tracking-[0.1em] text-[#061d34]">
                      Office
                    </h3>

                    <p className="mt-3 text-[15px] leading-7 text-[#66717c]">
                      Vogler Law Offices, PC
                      <br />
                      5320 E 2nd St Ste 10
                      <br />
                      Long Beach, CA 90803
                    </p>
                  </div>
                </div>

                <a
                  href="tel:+15628372021"
                  className="flex items-start gap-5 border border-[#ded8ce] bg-white px-6 py-6 transition-colors duration-200 hover:border-[#d39a3c]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#061d34] text-[23px] text-[#d39a3c]">
                    <HiPhone aria-hidden="true" />
                  </div>

                  <div>
                    <h3 className="text-[13px] font-bold uppercase tracking-[0.1em] text-[#061d34]">
                      Phone
                    </h3>

                    <p className="mt-3 text-[15px] text-[#66717c]">
                      +1 562-837-2021
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:admin@voglerlawoffices.com"
                  className="flex items-start gap-5 border border-[#ded8ce] bg-white px-6 py-6 transition-colors duration-200 hover:border-[#d39a3c]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#061d34] text-[23px] text-[#d39a3c]">
                    <HiMail aria-hidden="true" />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-[13px] font-bold uppercase tracking-[0.1em] text-[#061d34]">
                      Email
                    </h3>

                    <p className="mt-3 break-all text-[15px] text-[#66717c]">
                      admin@voglerlawoffices.com
                    </p>
                  </div>
                </a>
              </div>

              <div className="mt-7 border-l-4 border-[#d39a3c] bg-[#061d34] px-6 py-6">
                <p className="text-[14px] leading-7 text-white/75">
                  Submitting this form does not create an
                  attorney-client relationship. Do not send highly
                  sensitive or confidential information until the
                  firm confirms that representation has been
                  established.
                </p>
              </div>
            </aside>

            <div className="border border-[#ded8ce] bg-white px-6 py-9 shadow-[0_18px_60px_rgba(6,29,52,0.08)] sm:px-10 sm:py-11 lg:px-12">
              <h2 className="text-center font-serif text-[35px] font-bold uppercase leading-tight text-[#061d34] sm:text-[42px]">
                Appointment Form
              </h2>

              <div
                className="mx-auto mt-5 h-[3px] w-16 bg-[#d39a3c]"
                aria-hidden="true"
              />

              <form
                className="mt-10 space-y-7"
                onSubmit={handleSubmit}
                encType="multipart/form-data"
              >
                <input
                  type="hidden"
                  name="_subject"
                  value="New Appointment Request — Vogler Law Offices"
                />

                <div>
                  <label
                    htmlFor="full-name"
                    className="block text-[15px] font-semibold text-[#061d34]"
                  >
                    Full Name *
                  </label>

                  <input
                    id="full-name"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Full Name"
                    className="mt-3 h-[54px] w-full border border-[#cfcfcf] bg-white px-4 text-[15px] text-[#061d34] outline-none transition-colors placeholder:text-[#9a9a9a] focus:border-[#d39a3c] focus:ring-1 focus:ring-[#d39a3c]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-[15px] font-semibold text-[#061d34]"
                  >
                    Phone *
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="Phone"
                    className="mt-3 h-[54px] w-full border border-[#cfcfcf] bg-white px-4 text-[15px] text-[#061d34] outline-none transition-colors placeholder:text-[#9a9a9a] focus:border-[#d39a3c] focus:ring-1 focus:ring-[#d39a3c]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-[15px] font-semibold text-[#061d34]"
                  >
                    Email *
                  </label>

                  <div className="relative mt-3">
                    <HiMail
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[19px] text-[#8f8f8f]"
                      aria-hidden="true"
                    />

                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="Email"
                      className="h-[54px] w-full border border-[#cfcfcf] bg-white py-3 pl-12 pr-4 text-[15px] text-[#061d34] outline-none transition-colors placeholder:text-[#9a9a9a] focus:border-[#d39a3c] focus:ring-1 focus:ring-[#d39a3c]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="case-details"
                    className="block text-[15px] font-semibold text-[#061d34]"
                  >
                    Tell us about your case *
                  </label>

                  <textarea
                    id="case-details"
                    name="caseDetails"
                    required
                    rows={6}
                    placeholder="Tell us about your case"
                    className="mt-3 w-full resize-y border border-[#cfcfcf] bg-white px-4 py-4 text-[15px] leading-7 text-[#061d34] outline-none transition-colors placeholder:text-[#9a9a9a] focus:border-[#d39a3c] focus:ring-1 focus:ring-[#d39a3c]"
                  />
                </div>

                <div>
                  <p className="block text-[15px] font-semibold text-[#061d34]">
                    Do you have documents to submit?
                  </p>

                  <label
                    htmlFor="documents"
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    className="mt-3 flex min-h-[160px] cursor-pointer flex-col items-center justify-center border border-[#cfcfcf] bg-white px-6 py-7 text-center transition-colors duration-200 hover:border-[#d39a3c] hover:bg-[#fcfaf6]"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f3f5f7] text-[28px] text-[#061d34]">
                      <HiUpload aria-hidden="true" />
                    </span>

                    <span className="mt-4 text-[15px] font-semibold uppercase text-[#061d34]">
                      Upload Here
                    </span>

                    <span className="mt-2 text-[12px] leading-6 text-[#66717c]">
                      PDF, DOC/DOCX, XLS/XLSX, CSV, JPG/JPEG,
                      PNG or GIF
                      <br />
                      Maximum 5 files — 10 MB per file
                    </span>

                    <input
                      ref={fileInputRef}
                      id="documents"
                      type="file"
                      multiple
                      accept={acceptedFileTypes.join(",")}
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>

                  {selectedFiles.length > 0 && (
                    <div className="mt-4 border border-[#ded8ce] bg-[#f7f5f1] px-5 py-4">
                      <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-[#061d34]">
                        Selected documents
                      </p>

                      <ul className="mt-3 space-y-2">
                        {selectedFiles.map((file) => (
                          <li
                            key={`${file.name}-${file.size}`}
                            className="flex items-center gap-2 text-[13px] text-[#66717c]"
                          >
                            <HiCheckCircle
                              className="shrink-0 text-[18px] text-[#d39a3c]"
                              aria-hidden="true"
                            />

                            <span className="break-all">
                              {file.name}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {fileError && (
                    <p className="mt-3 flex items-start gap-2 text-[13px] leading-6 text-red-700">
                      <HiExclamationCircle
                        className="mt-1 shrink-0 text-[18px]"
                        aria-hidden="true"
                      />

                      {fileError}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="opposing-party"
                    className="block text-[15px] font-semibold text-[#061d34]"
                  >
                    Potential Opposing Party, if any
                  </label>

                  <input
                    id="opposing-party"
                    name="potentialOpposingParty"
                    type="text"
                    placeholder="Name of potential opposing party"
                    className="mt-3 h-[54px] w-full border border-[#cfcfcf] bg-white px-4 text-[15px] text-[#061d34] outline-none transition-colors placeholder:text-[#9a9a9a] focus:border-[#d39a3c] focus:ring-1 focus:ring-[#d39a3c]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="attorney"
                    className="block text-[15px] font-semibold text-[#061d34]"
                  >
                    Who do you want to schedule the appointment
                    with? *
                  </label>

                  <div className="relative mt-3">
                    <select
                      id="attorney"
                      name="preferredAttorney"
                      required
                      defaultValue=""
                      className="h-[54px] w-full appearance-none border border-[#cfcfcf] bg-white px-4 pr-12 text-[15px] text-[#061d34] outline-none transition-colors focus:border-[#d39a3c] focus:ring-1 focus:ring-[#d39a3c]"
                    >
                      <option value="" disabled>
                        Select an attorney
                      </option>

                      <option value="Michael J. Vogler">
                        Michael J. Vogler
                      </option>

                      <option value="Ana Clara Alves Vogler">
                        Ana Clara Alves Vogler
                      </option>

                      <option value="No preference">
                        No preference
                      </option>
                    </select>

                    <HiChevronDown
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[18px] text-[#8f8f8f]"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-type"
                    className="block text-[15px] font-semibold text-[#061d34]"
                  >
                    About the booking *
                  </label>

                  <div className="relative mt-3">
                    <select
                      id="booking-type"
                      name="bookingType"
                      required
                      defaultValue=""
                      className="h-[54px] w-full appearance-none border border-[#cfcfcf] bg-white px-4 pr-12 text-[15px] text-[#061d34] outline-none transition-colors focus:border-[#d39a3c] focus:ring-1 focus:ring-[#d39a3c]"
                    >
                      <option value="" disabled>
                        Select the appointment type
                      </option>

                      <option value="New client consultation">
                        New client consultation
                      </option>

                      <option value="Existing client appointment">
                        Existing client appointment
                      </option>

                      <option value="Case follow-up">
                        Case follow-up
                      </option>

                      <option value="Document review">
                        Document review
                      </option>

                      <option value="Other">Other</option>
                    </select>

                    <HiChevronDown
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[18px] text-[#8f8f8f]"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <fieldset>
                  <legend className="text-[15px] font-semibold text-[#061d34]">
                    What services do you need? *
                  </legend>

                  <div className="mt-4 space-y-4">
                    {services.map((service) => (
                      <label
                        key={service}
                        className="flex cursor-pointer items-start gap-3 text-[15px] leading-6 text-[#061d34]"
                      >
                        <input
                          type="radio"
                          name="service"
                          value={service}
                          required
                          className="mt-1 h-4 w-4 shrink-0 accent-[#d39a3c]"
                        />

                        <span>{service}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <button
                  type="submit"
                  disabled={submissionStatus === "submitting"}
                  className="flex min-h-[58px] w-full items-center justify-center bg-[#164b60] px-7 text-[14px] font-bold uppercase tracking-[0.04em] text-white transition-colors duration-200 hover:bg-[#061d34] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submissionStatus === "submitting"
                    ? "Sending Appointment Request..."
                    : "Book an Appointment Now"}
                </button>

                <label className="flex cursor-pointer items-start gap-4">
                  <input
                    type="checkbox"
                    name="smsConsent"
                    value="Yes"
                    className="mt-1 h-4 w-4 shrink-0 accent-[#d39a3c]"
                  />

                  <span className="text-[14px] leading-6 text-[#061d34]">
                    I consent to receive SMS notifications,
                    alerts and occasional marketing communication
                    from Vogler Law Offices, PC. Message frequency
                    varies. Message and data rates may apply. Text
                    HELP to +1 562-837-2021 for assistance. Reply
                    STOP to unsubscribe at any time.
                  </span>
                </label>

                {submissionStatus !== "idle" &&
                  submissionStatus !== "submitting" && (
                    <div
                      className={[
                        "flex items-start gap-3 border px-5 py-4 text-[14px] leading-6",
                        submissionStatus === "success"
                          ? "border-green-300 bg-green-50 text-green-800"
                          : "border-red-300 bg-red-50 text-red-800",
                      ].join(" ")}
                      role="status"
                    >
                      {submissionStatus === "success" ? (
                        <HiCheckCircle
                          className="mt-1 shrink-0 text-[20px]"
                          aria-hidden="true"
                        />
                      ) : (
                        <HiExclamationCircle
                          className="mt-1 shrink-0 text-[20px]"
                          aria-hidden="true"
                        />
                      )}

                      <span>{submissionMessage}</span>
                    </div>
                  )}

                <p className="text-center text-[13px] leading-6 text-[#66717c]">
                  By submitting this form, you acknowledge that
                  the information provided will be used to review
                  and respond to your appointment request.
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}