import { useState } from "react";
import {
  HiChevronDown,
  HiMenu,
  HiOutlinePhone,
  HiX,
} from "react-icons/hi";
import { Link, NavLink } from "react-router-dom";

const navigation = [
  {
    label: "Home",
    to: "/",
  },
  {
    label: "About",
    to: "/about",
  },
  {
    label: "Practice Areas",
    to: "/practice-areas",
    children: [
      {
        label: "Business Law",
        to: "/practice-areas/business-law",
      },
      {
        label: "Estate Planning",
        to: "/practice-areas/estate-planning",
      },
      {
        label: "Civil Litigation",
        to: "/practice-areas/civil-litigation",
      },
      {
        label: "International Matters",
        to: "/practice-areas/international-matters",
      },
    ],
  },
  {
    label: "Attorney",
    to: "/team",
  },
  {
    label: "Contact",
    to: "/contact",
  },
];

export default function Header() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isPracticeOpen, setIsPracticeOpen] = useState(false);

  const closeMobileMenu = () => {
    setIsMobileOpen(false);
    setIsPracticeOpen(false);
  };

  return (
    <header className="relative z-50 bg-white shadow-[0_1px_0_rgba(6,29,52,0.12)]">
      <div className="bg-[#061d34]">
        <div className="mx-auto flex min-h-[40px] w-full max-w-[1600px] items-center justify-between gap-6 px-6 sm:px-8 lg:px-10 xl:px-12">
          <p className="hidden text-[11px] font-semibold uppercase tracking-[0.13em] text-white/75 sm:block">
            Serving California, Washington State and Brazil
          </p>

          <a
            href="tel:+10000000000"
            className="ml-auto inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.08em] text-white transition-colors duration-200 hover:text-[#d39a3c]"
          >
            <HiOutlinePhone
              className="text-[17px] text-[#d39a3c]"
              aria-hidden="true"
            />

            Call Our Office
          </a>
        </div>
      </div>

      <div className="mx-auto flex min-h-[92px] w-full max-w-[1600px] items-center justify-between px-6 sm:px-8 lg:px-10 xl:px-12">
        <Link
          to="/"
          onClick={closeMobileMenu}
          className="inline-flex flex-col"
          aria-label="Vogler Law Offices home"
        >
          <span className="font-serif text-[31px] leading-none tracking-[-0.02em] text-[#061d34] sm:text-[34px]">
            Vogler
          </span>

          <span className="mt-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#d39a3c] sm:text-[11px]">
            Law Offices, PC
          </span>
        </Link>

        <nav
          className="hidden items-center gap-7 lg:flex xl:gap-9"
          aria-label="Main navigation"
        >
          {navigation.map((item) => {
            if (!item.children) {
              return (
                <NavLink
                  key={item.label}
                  to={item.to}
                  className={({ isActive }) =>
                    `relative py-3 text-[13px] font-bold uppercase tracking-[0.07em] transition-colors duration-200 ${
                      isActive
                        ? "text-[#d39a3c]"
                        : "text-[#061d34] hover:text-[#d39a3c]"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            }

            return (
              <div
                key={item.label}
                className="group relative"
              >
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-1 py-3 text-[13px] font-bold uppercase tracking-[0.07em] transition-colors duration-200 ${
                      isActive
                        ? "text-[#d39a3c]"
                        : "text-[#061d34] hover:text-[#d39a3c]"
                    }`
                  }
                >
                  {item.label}

                  <HiChevronDown
                    className="text-[16px] transition-transform duration-200 group-hover:rotate-180"
                    aria-hidden="true"
                  />
                </NavLink>

                <div className="invisible absolute left-0 top-full min-w-[245px] translate-y-2 border-t-[3px] border-[#d39a3c] bg-white py-3 opacity-0 shadow-[0_18px_50px_rgba(6,29,52,0.18)] transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      to={child.to}
                      className="block px-6 py-3 text-[14px] font-semibold text-[#455361] transition-colors duration-200 hover:bg-[#f7f5f1] hover:text-[#d39a3c]"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/contact"
            className="inline-flex min-h-[48px] items-center justify-center bg-[#d39a3c] px-6 text-[12px] font-bold uppercase tracking-[0.06em] text-[#061d34] transition-colors duration-200 hover:bg-[#061d34] hover:text-white"
          >
            Free Consultation
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsMobileOpen((current) => !current)}
          className="flex h-11 w-11 items-center justify-center border border-[#d9d4ca] text-[#061d34] lg:hidden"
          aria-label={isMobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMobileOpen}
        >
          {isMobileOpen ? (
            <HiX className="text-[25px]" aria-hidden="true" />
          ) : (
            <HiMenu className="text-[25px]" aria-hidden="true" />
          )}
        </button>
      </div>

      <div
        className={`overflow-hidden border-t border-[#e6e1d8] bg-white transition-all duration-300 lg:hidden ${
          isMobileOpen
            ? "max-h-[800px] opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <nav
          className="px-6 py-5 sm:px-8"
          aria-label="Mobile navigation"
        >
          {navigation.map((item) => {
            if (!item.children) {
              return (
                <NavLink
                  key={item.label}
                  to={item.to}
                  onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    `block border-b border-[#ebe6dd] py-4 text-[14px] font-bold uppercase tracking-[0.07em] ${
                      isActive
                        ? "text-[#d39a3c]"
                        : "text-[#061d34]"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            }

            return (
              <div
                key={item.label}
                className="border-b border-[#ebe6dd]"
              >
                <button
                  type="button"
                  onClick={() =>
                    setIsPracticeOpen((current) => !current)
                  }
                  className="flex w-full items-center justify-between py-4 text-left text-[14px] font-bold uppercase tracking-[0.07em] text-[#061d34]"
                  aria-expanded={isPracticeOpen}
                >
                  {item.label}

                  <HiChevronDown
                    className={`text-[18px] transition-transform duration-200 ${
                      isPracticeOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    isPracticeOpen
                      ? "grid-rows-[1fr]"
                      : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pb-3 pl-4">
                      <Link
                        to={item.to}
                        onClick={closeMobileMenu}
                        className="block py-3 text-[14px] font-semibold text-[#d39a3c]"
                      >
                        View All Practice Areas
                      </Link>

                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          to={child.to}
                          onClick={closeMobileMenu}
                          className="block py-3 text-[14px] font-semibold text-[#66717c]"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          <Link
            to="/contact"
            onClick={closeMobileMenu}
            className="mt-6 inline-flex min-h-[50px] w-full items-center justify-center bg-[#d39a3c] px-6 text-[13px] font-bold uppercase tracking-[0.06em] text-[#061d34]"
          >
            Free Consultation
          </Link>
        </nav>
      </div>
    </header>
  );
}