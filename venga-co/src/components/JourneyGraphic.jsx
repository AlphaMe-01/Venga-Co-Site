const defaultHighlights = [
  "Clear priorities before the move begins",
  "Support built around practical admin steps",
  "A calmer arrival with less guesswork",
];

function JourneyGraphic({
  dark = true,
  eyebrow = "Support flow",
  title = "Guidance that keeps moving",
  description = "A quieter visual rhythm inspired by movement, transition, and minimal editorial layouts.",
  highlights = defaultHighlights,
  badges = ["Checklist", "Arrival", "Support"],
}) {
  return (
    <div
      data-reveal="scale"
      className={[
        "journey-panel relative overflow-hidden border",
        dark
          ? "border-white/12 bg-[#1B1B1B]"
          : "border-[#2C2C2C]/10 bg-[#FCFAF6]",
      ].join(" ")}
    >
      <div className="ambient-orb ambient-orb-one" />
      <div className="ambient-orb ambient-orb-two" />
      <div className="orbit-ring orbit-ring-large" />
      <div className="orbit-ring orbit-ring-small" />

      <div className="relative z-10 grid min-h-[24rem] gap-6 p-6 sm:min-h-[27rem] sm:p-8">
        <div className="flex items-start justify-between gap-6">
          <div className="max-w-[14rem]">
            <p
              className={[
                "text-[11px] font-semibold uppercase tracking-[0.24em]",
                dark ? "text-[#B68A5A]" : "text-[#B68A5A]",
              ].join(" ")}
            >
              {eyebrow}
            </p>
            <p
              className={[
                "mt-4 text-sm leading-7",
                dark ? "text-white/64" : "text-[#2C2C2C]/64",
              ].join(" ")}
            >
              {description}
            </p>
          </div>
          <p
            className={[
              "text-[11px] font-semibold uppercase tracking-[0.24em]",
              dark
                ? "border border-white/12 bg-white/6 px-4 py-2 text-white/78"
                : "border border-[#2C2C2C]/10 bg-white/72 px-4 py-2 text-[#2C2C2C]/56",
            ].join(" ")}
          >
            Guided flow
          </p>
        </div>

        <div className="stack-scene">
          <div
            className={[
              "support-card left-0 top-0 w-[86%] max-w-[23rem] p-6 sm:p-7",
              dark ? "" : "support-card-light",
            ].join(" ")}
          >
            <p
              className={[
                "text-[11px] font-semibold uppercase tracking-[0.24em]",
                dark ? "text-white/68" : "text-[#B68A5A]",
              ].join(" ")}
            >
              Priority
            </p>
            <h3
              className={[
                "mt-5 max-w-[10ch] text-3xl leading-[1.02]",
                dark ? "text-white" : "text-[#2C2C2C]",
              ].join(" ")}
            >
              {title}
            </h3>

            <div className="mt-6 space-y-4">
              {highlights.map((highlight) => (
                <div key={highlight} className="stack-highlight">
                  <span className="stack-highlight-bullet" />
                  <p
                    className={[
                      "text-sm leading-7",
                      dark ? "text-white/72" : "text-[#2C2C2C]/72",
                    ].join(" ")}
                  >
                    {highlight}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div
            className={[
              "support-card bottom-0 right-0 w-[72%] max-w-[16rem] p-5 sm:p-6",
              dark ? "" : "support-card-light",
            ].join(" ")}
            style={{ animationDelay: "-5s" }}
          >
            <p
              className={[
                "text-[11px] font-semibold uppercase tracking-[0.24em]",
                dark ? "text-white/68" : "text-[#B68A5A]",
              ].join(" ")}
            >
              Focus areas
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {badges.map((badge) => (
                <span
                  key={badge}
                  className={[
                    "border px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em]",
                    dark
                      ? "border-white/12 bg-white/6 text-white/80"
                      : "border-[#2C2C2C]/10 bg-white/84 text-[#2C2C2C]/68",
                  ].join(" ")}
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div
          className={[
            "journey-line mt-auto h-px w-24",
            dark ? "bg-white/16" : "bg-[#2C2C2C]/14",
          ].join(" ")}
        />
      </div>
    </div>
  );
}

export default JourneyGraphic;
