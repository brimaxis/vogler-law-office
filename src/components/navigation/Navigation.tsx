import { useState } from "react";
import {
  HiArrowRight,
  HiChevronDown,
  HiLocationMarker,
  HiMail,
  HiMenu,
  HiPhone,
  HiX,
} from "react-icons/hi";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";

type NavigationChild = {
  label: string;
  path: string;
};

type NavigationItem = {
  label: string;
  path: string;
  children?: NavigationChild[];
};

const navigationItems: NavigationItem[] = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "About Us",
    path: "/about",
    children: [
      {
        label: "About Vogler Law Offices",
        path: "/about",
      },
      {
        label: "Our Team",
        path: "/team",
      },
    ],
  },
  {
    label: "Practice Areas",
    path: "/practice-areas",
    children: [
      {
        label: "View All Practice Areas",
        path: "/practice-areas",
      },
    ],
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
    children: [
      {
        label: "View All Resources",
        path: "/resources",
      },
      {
        label: "Legal Insights",
        path: "/resources/legal-insights",
      },
      {
        label: "Frequently Asked Questions",
        path: "/resources/faq",
      },
    ],
  },
  {
    label: "Contact",
    path: "/contact",
  },
];

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openMobileDropdown, setOpenMobileDropdown] = useState<
    string | null
  >(null);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setOpenMobileDropdown(null);
  };

  const toggleMobileDropdown = (label: string) => {
    setOpenMobileDropdown((currentLabel) =>
      currentLabel === label ? null : label,
    );
  };

  return (
    <header className="relative z-50 w-full">
      <div className="bg-[#dca23c] text-[#061d34]">
        <div className="mx-auto flex min-h-[60px] w-full max-w-[1920px] items-center justify-between gap-6 px-6 sm:px-8 lg:px-14">
          <div className="flex min-w-0 items-center gap-7 xl:gap-10">
            <a
              href="https://maps.google.com/?q=5320+E+2nd+St+Ste+10+Long+Beach+CA+90803"
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-3 text-[14px] font-semibold transition-opacity duration-200 hover:opacity-70 lg:flex"
            >
              <HiLocationMarker
                className="shrink-0 text-[20px]"
                aria-hidden="true"
              />
              <span>5320 E 2nd St Ste 10, Long Beach, CA 90803</span>
            </a>

            <a
              href="tel:+15628372021"
              className="flex items-center gap-3 text-[14px] font-semibold transition-opacity duration-200 hover:opacity-70"
            >
              <HiPhone
                className="shrink-0 text-[19px]"
                aria-hidden="true"
              />
              <span className="hidden sm:inline">+1 562-837-2021</span>
            </a>

            <a
              href="mailto:admin@voglerlawoffices.com"
              className="hidden items-center gap-3 text-[14px] font-semibold transition-opacity duration-200 hover:opacity-70 md:flex"
            >
              <HiMail
                className="shrink-0 text-[20px]"
                aria-hidden="true"
              />
              <span>admin@voglerlawoffices.com</span>
            </a>
          </div>

          <div className="flex shrink-0 items-center gap-7">
            <a href="#" aria-label="Facebook" className="text-[18px] transition-opacity duration-200 hover:opacity-60">
              <FaFacebookF aria-hidden="true" />
            </a>
            <a href="#" aria-label="Instagram" className="text-[19px] transition-opacity duration-200 hover:opacity-60">
              <FaInstagram aria-hidden="true" />
            </a>
            <a href="#" aria-label="LinkedIn" className="text-[19px] transition-opacity duration-200 hover:opacity-60">
              <FaLinkedinIn aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-b border-white/10 bg-[#061d34]">
        <div className="mx-auto flex min-h-[150px] w-full max-w-[1920px] items-center gap-7 px-6 sm:px-8 lg:px-14">
          <Link
            to="/"
            onClick={closeMobileMenu}
            className="flex w-[190px] shrink-0 items-center justify-start"
            aria-label="Vogler Law Offices home"
          >
            <img
              src="/images/logo/vogler_logo.png"
              alt="Vogler Law Offices, PC"
              className="h-[136px] w-[136px] object-contain"
            />
          </Link>

          <nav
            className="hidden min-w-0 flex-1 items-center justify-center gap-6 lg:flex xl:gap-9"
            aria-label="Main navigation"
          >
            {navigationItems.map((item) => {
              const baseClass =
                "relative inline-flex items-center gap-1.5 whitespace-nowrap py-4 text-[14px] font-bold uppercase tracking-[0.035em] transition-colors duration-200";

              if (!item.children) {
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/"}
                    className={baseClass}
                    style={({ isActive }) => ({
                      color: isActive ? "#dca23c" : "#ffffff",
                    })}
                  >
                    {({ isActive }) => (
                      <>
                        <span>{item.label}</span>
                        <span
                          className="absolute bottom-0 left-0 h-[3px] bg-[#dca23c] transition-all duration-200"
                          style={{ width: isActive ? "100%" : "0%" }}
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </NavLink>
                );
              }

              return (
                <div key={item.path} className="group relative">
                  <NavLink
                    to={item.path}
                    className={baseClass}
                    style={({ isActive }) => ({
                      color: isActive ? "#dca23c" : "#ffffff",
                    })}
                  >
                    <span>{item.label}</span>
                    <HiChevronDown
                      className="text-[17px] transition-transform duration-200 group-hover:rotate-180"
                      aria-hidden="true"
                    />
                  </NavLink>

                  <div className="invisible absolute left-1/2 top-full z-50 w-[310px] -translate-x-1/2 translate-y-3 border-t-[3px] border-[#dca23c] bg-white opacity-0 shadow-[0_18px_50px_rgba(0,0,0,0.25)] transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    {item.children.map((child, index) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className={[
                          "block px-7 py-4 text-[15px] font-bold text-[#061d34] transition-colors duration-200 hover:bg-[#f7f5f1] hover:text-[#dca23c]",
                          index !== item.children!.length - 1
                            ? "border-b border-[#e2ddd4]"
                            : "",
                        ].join(" ")}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </nav>

          <Link
            to="/contact"
            className="ml-auto hidden min-h-[56px] shrink-0 items-center justify-center gap-4 bg-[#dca23c] px-8 text-[14px] font-bold uppercase tracking-[0.045em] text-[#061d34] transition-colors duration-200 hover:bg-white lg:inline-flex"
          >
            Contact Us
            <HiArrowRight className="text-[19px]" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() =>
              setIsMobileMenuOpen((currentValue) => !currentValue)
            }
            className="ml-auto flex h-12 w-12 shrink-0 items-center justify-center border border-white/30 text-white transition-colors duration-200 hover:border-[#dca23c] hover:text-[#dca23c] lg:hidden"
            aria-label={
              isMobileMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <HiX className="text-[27px]" aria-hidden="true" />
            ) : (
              <HiMenu className="text-[27px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        className={[
          "overflow-hidden border-t border-white/10 bg-[#061d34] transition-all duration-300 lg:hidden",
          isMobileMenuOpen
            ? "max-h-[1200px] opacity-100"
            : "max-h-0 opacity-0",
        ].join(" ")}
      >
        <nav className="px-6 pb-7 pt-3 sm:px-8" aria-label="Mobile navigation">
          {navigationItems.map((item) => {
            if (!item.children) {
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={closeMobileMenu}
                  className="block border-b border-white/10 py-4 text-[14px] font-bold uppercase tracking-[0.07em]"
                  style={({ isActive }) => ({
                    color: isActive ? "#dca23c" : "#ffffff",
                  })}
                >
                  {item.label}
                </NavLink>
              );
            }

            const isDropdownOpen = openMobileDropdown === item.label;

            return (
              <div key={item.path} className="border-b border-white/10">
                <button
                  type="button"
                  onClick={() => toggleMobileDropdown(item.label)}
                  className="flex w-full items-center justify-between py-4 text-left text-[14px] font-bold uppercase tracking-[0.07em] text-white"
                  aria-expanded={isDropdownOpen}
                >
                  {item.label}
                  <HiChevronDown
                    className={[
                      "text-[19px] text-[#dca23c] transition-transform duration-200",
                      isDropdownOpen ? "rotate-180" : "",
                    ].join(" ")}
                    aria-hidden="true"
                  />
                </button>

                <div
                  className={[
                    "grid transition-all duration-300",
                    isDropdownOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0",
                  ].join(" ")}
                >
                  <div className="overflow-hidden">
                    <div className="pb-4 pl-4">
                      {item.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          onClick={closeMobileMenu}
                          className="block border-l-2 border-[#dca23c] px-5 py-4 text-[14px] font-semibold text-white/75 transition-colors duration-200 hover:bg-white/5 hover:text-[#dca23c]"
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
            className="mt-6 inline-flex min-h-[54px] w-full items-center justify-center gap-4 bg-[#dca23c] px-6 text-[13px] font-bold uppercase tracking-[0.07em] text-[#061d34]"
          >
            Contact Us
            <HiArrowRight className="text-[18px]" aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
