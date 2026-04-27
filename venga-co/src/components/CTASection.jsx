import { Link } from "react-router-dom";

const secondaryButtonClass =
  "editorial-link text-white/72 hover:text-[#B68A5A]";

function CTASection({
  title,
  description,
  primaryLabel = "Get Started",
  primaryTo = "/contact",
  secondaryLabel = "View Packages",
  secondaryTo = "/packages",
  dark = false,
}) {
  return (
    <section className={dark ? "bg-[#171717] py-24 text-white" : "bg-[#F6F1E9] py-24 text-[#2C2C2C]"}>
      <div className="section-shell">
        <div
          data-reveal="up"
          className={[
            "px-6 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-12",
            dark
              ? "border border-white/14"
              : "border border-[#2C2C2C]/12 bg-[#FCFAF6]",
          ].join(" ")}
        >
          <span className="eyebrow">Venga - let&apos;s get you to Spain.</span>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
            <div className="max-w-3xl">
              <h2 className={["max-w-[13ch] text-4xl leading-[0.95] sm:text-6xl", dark ? "text-white" : "text-[#2C2C2C]"].join(" ")}>
                {title}
              </h2>
              <p className={["mt-5 max-w-2xl text-base leading-8", dark ? "text-white/72" : "text-[#2C2C2C]/72"].join(" ")}>
                {description}
              </p>
            </div>

            <div
              data-reveal="up"
              style={{ "--reveal-delay": "120ms" }}
              className={["pt-5 lg:pt-0", dark ? "border-t border-white/12 lg:border-t-0" : "border-t border-[#2C2C2C]/10 lg:border-t-0"].join(" ")}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B68A5A]">
                Next step
              </p>
              <p className={["mt-3 max-w-lg text-sm leading-7", dark ? "text-white/72" : "text-[#2C2C2C]/72"].join(" ")}>
                Start with an intake form or consultation so the support can
                match your move, timeline, and city.
              </p>
              <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
                <Link
                  to={primaryTo}
                  className={`mono-button ${dark ? "mono-button-light" : "mono-button-dark"}`}
                >
                  {primaryLabel}
                </Link>
                <Link
                  to={secondaryTo}
                  className={dark ? secondaryButtonClass : "editorial-link text-[#2C2C2C]/72 hover:text-[#B68A5A]"}
                >
                  {secondaryLabel}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTASection;
