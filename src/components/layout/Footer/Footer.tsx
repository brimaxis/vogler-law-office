import {
  HiArrowRight,
  HiLocationMarker,
  HiMail,
  HiPhone,
} from "react-icons/hi";
import { Link } from "react-router-dom";

const quickLinks = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "About Us",
    path: "/about",
  },
  {
    label: "Practice Areas",
    path: "/practice-areas",
  },
  {
    label: "Our Team",
    path: "/team",
  },
  {
    label: "Testimonials",
    path: "/testimonials",
  },
  {
    label: "Resources",
    path: "/resources",
  },
  {
    label: "Contact",
    path: "/contact",
  },
];

const practiceAreas = [
  {
    label: "Family Law",
    path: "/practice-areas",
  },
  {
    label: "Family Immigration",
    path: "/practice-areas",
  },
  {
    label: "Estate Planning",
    path: "/practice-areas",
  },
  {
    label: "Brazilian Business and Tax Law",
    path: "/practice-areas",
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t-[5px] border-[#d39a3c] bg-[#031424] text-white">
      <div
        className="absolute inset-0 opacity-[0.025]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto w-full max-w-[1500px] px-6 sm:px-8 lg:px-10 xl:px-12">
        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.2fr_1.15fr_0.85fr_1fr] lg:gap-10 lg:py-16">
          <div>
            <Link
              to="/"
              className="inline-flex"
              aria-label="Vogler Law Offices home"
            >
              <img
                src="/images/logo/vogler_logo.png"
                alt="Vogler Law Offices, PC"
                className="h-[100px] w-auto max-w-[260px] object-contain object-left"
              />
            </Link>

            <p className="mt-5 max-w-[300px] font-serif text-[20px] italic leading-8 text-[#d39a3c]">
              A boutique law firm with a personal touch.
            </p>

            <p className="mt-5 max-w-[330px] text-[14px] leading-7 text-white/60">
              Personalized legal representation for individuals, families and
              businesses with matters involving California, Washington State
              and Brazil.
            </p>

            <Link
              to="/contact"
              className="mt-7 inline-flex min-h-[48px] items-center justify-center gap-3 border border-[#d39a3c] px-6 text-[12px] font-bold uppercase tracking-[0.08em] text-[#d39a3c] transition-colors duration-200 hover:bg-[#d39a3c] hover:text-[#031424]"
            >
              Free Consultation

              <HiArrowRight
                className="text-[17px]"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div>
            <h2 className="border-b border-white/10 pb-4 text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
              Contact
            </h2>

            <div className="mt-6 space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#d39a3c]/40 text-[20px] text-[#d39a3c]">
                  <HiLocationMarker aria-hidden="true" />
                </div>

                <address className="not-italic text-[14px] leading-7 text-white/70">
                  Vogler Law Offices, PC
                  <br />
                  5320 E 2nd St Ste 10
                  <br />
                  Long Beach, CA 90803
                </address>
              </div>

              <a
                href="tel:+15628372021"
                className="flex items-center gap-4 text-[14px] text-white/70 transition-colors duration-200 hover:text-[#d39a3c]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#d39a3c]/40 text-[20px] text-[#d39a3c]">
                  <HiPhone aria-hidden="true" />
                </div>

                +1 562-837-2021
              </a>

              <a
                href="mailto:admin@voglerlawoffices.com"
                className="flex items-start gap-4 text-[14px] text-white/70 transition-colors duration-200 hover:text-[#d39a3c]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#d39a3c]/40 text-[20px] text-[#d39a3c]">
                  <HiMail aria-hidden="true" />
                </div>

                <span className="min-w-0 break-all pt-2">
                  admin@voglerlawoffices.com
                </span>
              </a>
            </div>
          </div>

          <div>
            <h2 className="border-b border-white/10 pb-4 text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
              Quick Links
            </h2>

            <nav
              className="mt-6 space-y-3"
              aria-label="Footer navigation"
            >
              {quickLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="group flex items-center gap-3 text-[14px] text-white/70 transition-colors duration-200 hover:text-[#d39a3c]"
                >
                  <span
                    className="h-[1px] w-3 bg-[#d39a3c]/60 transition-all duration-200 group-hover:w-5"
                    aria-hidden="true"
                  />

                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="border-b border-white/10 pb-4 text-[13px] font-bold uppercase tracking-[0.18em] text-[#d39a3c]">
              Practice Areas
            </h2>

            <nav
              className="mt-6 space-y-4"
              aria-label="Footer practice areas"
            >
              {practiceAreas.map((practiceArea) => (
                <Link
                  key={practiceArea.label}
                  to={practiceArea.path}
                  className="group flex items-start gap-3 text-[14px] leading-6 text-white/70 transition-colors duration-200 hover:text-[#d39a3c]"
                >
                  <span
                    className="mt-[11px] h-[5px] w-[5px] shrink-0 bg-[#d39a3c]"
                    aria-hidden="true"
                  />

                  {practiceArea.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-[#020e19]">
        <div className="mx-auto flex w-full max-w-[1500px] flex-col gap-4 px-6 py-6 text-[12px] text-white/50 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10 xl:px-12">
          <p>
            © 2026 Vogler Law Offices, PC. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              to="/privacy"
              className="transition-colors duration-200 hover:text-[#d39a3c]"
            >
              Privacy Policy
            </Link>

            <span
              className="hidden h-3 w-px bg-white/20 sm:block"
              aria-hidden="true"
            />

            <Link
              to="/legal-disclaimer"
              className="transition-colors duration-200 hover:text-[#d39a3c]"
            >
              Legal Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}