import { Link } from "react-router-dom";

const secondaryButtonClass =
  "editorial-link text-white/72 hover:text-[#B68A5A]";

function Hero() {
  const heroNotes = [
    "Clear guidance before arrival",
    "Support for study, work, sport, and expat moves",
    "Administrative coordination without legal representation",
  ];

  return (
    <section className="hero-murcia-band border-b border-white/12 pt-8 text-white">
      <div className="section-shell-wide">
        <div className="mt-6 border-t border-white/12 pb-20 pt-14 sm:pb-24 sm:pt-16">
          <div data-reveal="up" className="max-w-[66rem]">
            <span className="eyebrow">Venga Co. / Spain relocation support</span>
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B68A5A]">
              Your next chapter, made simple.
            </p>
            <h1 className="mt-5 max-w-[9.5ch] text-balance text-[2.9rem] leading-[0.92] text-white sm:max-w-[11ch] sm:text-[5rem] lg:max-w-[12ch] lg:text-[6rem] xl:max-w-none xl:text-[6.5rem] xl:whitespace-nowrap">
              Move to Spain with confidence.
            </h1>
            <p className="mt-5 max-w-[34rem] text-[0.98rem] leading-[1.8] text-white/72 sm:mt-6 sm:max-w-[40rem] sm:text-lg sm:leading-[1.85]">
              Relocation support for students, professionals, athletes, and
              expats who want the process to feel clearer, calmer, and more
              organized from the start.
            </p>
          </div>

          <div
            data-reveal="up"
            style={{ "--reveal-delay": "120ms" }}
            className="mt-7 flex flex-col gap-4 sm:mt-8 sm:flex-row sm:items-center sm:gap-5"
          >
            <Link
              to="/contact"
              className="mono-button mono-button-light w-full justify-center sm:w-auto"
            >
              Get Started
            </Link>
            <Link to="/packages" className={`${secondaryButtonClass} w-fit`}>
              View Packages
            </Link>
          </div>

          <div className="mt-8 grid gap-4 border-t border-white/12 pt-6 sm:mt-10 sm:gap-5 sm:pt-7 lg:max-w-[60rem] lg:grid-cols-3">
            {heroNotes.map((note, index) => (
              <div
                key={note}
                data-reveal="up"
                style={{ "--reveal-delay": `${220 + index * 80}ms` }}
              >
                <div className="journey-line mb-4 h-px w-full bg-white/12" />
                <p className="max-w-none text-sm leading-7 text-white/72 sm:max-w-[18ch]">
                  {note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
