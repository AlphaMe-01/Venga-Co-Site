import { Link } from "react-router-dom";
import { contactDetails, footerDisclaimer, navLinks } from "../data/siteContent";
import BrandLogo from "./BrandLogo";

function Footer() {
  return (
    <footer className="border-t border-white/12 bg-[#171717] text-white">
      <div className="section-shell py-10 sm:py-12">
        <div
          data-reveal="up"
          className="overflow-hidden border border-white/12 bg-[#1B1B1B]"
        >
          <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
            <div className="border-b border-white/12 px-6 py-7 lg:border-b-0 lg:border-r sm:px-8">
              <BrandLogo compact className="max-w-[11.5rem] items-start" />
              <p className="mt-6 max-w-[30rem] text-sm leading-7 text-white/72">
                Relocation guidance, coordination, and calm support for moving to Spain.
              </p>
              <p className="mt-4 max-w-[38rem] text-sm leading-7 text-white/52">
                {footerDisclaimer}
              </p>
            </div>

            <div className="grid sm:grid-cols-2">
              <div className="border-b border-white/12 px-6 py-7 sm:border-b-0 sm:border-r sm:px-8">
                <span className="eyebrow">Contact us</span>
                <div className="mt-6 space-y-3 text-sm leading-7 text-white/72">
                  <p>
                    <a href={`mailto:${contactDetails.email}`} className="hover:text-[#B68A5A]">
                      {contactDetails.email}
                    </a>
                  </p>
                  <p>{contactDetails.instagram}</p>
                  <p>{contactDetails.tiktok}</p>
                </div>
              </div>
              <div className="px-6 py-7 sm:px-8">
                <span className="eyebrow">Explore</span>
                <div className="mt-6 grid gap-3 text-sm font-semibold text-white/80">
                  {navLinks.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      className="hover:text-[#B68A5A]"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-white/12 px-6 py-5 text-sm text-white/52 sm:px-8 sm:text-[13px] lg:flex-row lg:items-center lg:justify-between">
            <p className="leading-7">
              Guidance, coordination, and administrative support for moving to Spain.
            </p>
            <p className="leading-7">Instagram / @venga_team / Email</p>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>(c) {new Date().getFullYear()} Venga Co. All rights reserved.</p>
          <p>Venga Co.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
