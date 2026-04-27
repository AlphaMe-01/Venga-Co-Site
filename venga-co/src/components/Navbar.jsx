import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navLinks } from "../data/siteContent";
import BrandLogo from "./BrandLogo";

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 18);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={[
        "motion-header nav-shell fixed inset-x-0 top-0 z-50 border-b text-white backdrop-blur-md",
        isScrolled
          ? "border-white/10 bg-[#171717]/96 shadow-[0_16px_44px_rgba(0,0,0,0.22)]"
          : "border-white/12 bg-[#171717]/84",
      ].join(" ")}
    >
      <div className="section-shell">
        <div
          className={[
            "flex items-center justify-between gap-4 transition-[min-height] duration-300",
            isScrolled ? "min-h-[4.8rem]" : "min-h-[5.6rem]",
          ].join(" ")}
        >
          <Link
            to="/"
            className="flex items-center gap-3 transition-transform duration-300 hover:-translate-y-0.5"
          >
            <BrandLogo glow compact className="max-w-[12rem] sm:max-w-[14.25rem]" />
          </Link>

          <nav className="hidden items-center gap-1 xl:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  [
                    "nav-link px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em]",
                    isActive
                      ? "nav-link-active text-[#B68A5A]"
                      : "text-white/74 hover:text-[#B68A5A]",
                  ].join(" ")
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden xl:block">
            <Link to="/contact" className="mono-button mono-button-light">
              Get Started
            </Link>
          </div>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation"
            onClick={() => setMobileOpen((current) => !current)}
            className="inline-flex h-11 w-24 items-center justify-center border border-white/16 bg-transparent text-white hover:border-[#B68A5A] hover:text-[#B68A5A] xl:hidden"
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
              {mobileOpen ? "Close" : "Menu"}
            </span>
          </button>
        </div>

        {mobileOpen ? (
          <nav className="mobile-panel-enter grid gap-2 border-t border-white/10 pb-5 pt-4 xl:hidden">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  [
                    "border px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.2em]",
                    isActive
                      ? "border-white/20 bg-white/8 text-white"
                      : "border-white/10 bg-transparent text-white/74 hover:border-[#B68A5A]/30 hover:text-[#B68A5A]",
                  ].join(" ")
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link to="/contact" className="mono-button mono-button-light w-full">
              Get Started
            </Link>
          </nav>
        ) : null}
      </div>
    </header>
  );
}

export default Navbar;
