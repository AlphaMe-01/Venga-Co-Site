function VisualShowcase({
  eyebrow = "Placeholder image",
  title = "Relocation support that feels calmer from day one.",
  description = "A premium visual stand-in for future photography or art-directed brand imagery.",
  badges = ["Madrid", "Barcelona", "Valencia"],
  compact = false,
}) {
  return (
    <div
      className={[
        "glow-accent relative overflow-hidden border border-[#2C2C2C]/10 bg-[linear-gradient(180deg,#FCFAF6_0%,#F2EDE6_100%)] p-5 sm:p-6",
        compact ? "max-w-xl" : "",
      ].join(" ")}
    >
      <div className="grid-wash absolute inset-0 opacity-25" />
      <div className="absolute -right-10 top-8 h-40 w-40 rounded-full bg-[#B68A5A]/12 blur-3xl" />
      <div className="absolute -left-6 bottom-10 h-28 w-28 rounded-full border border-[#2C2C2C]/8" />

      <div className="relative space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="eyebrow">{eyebrow}</span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#2C2C2C]/52">
            Spain arrival planning
          </span>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.12fr_0.88fr]">
          <div className="bg-[#1F1F1F] p-7 text-white shadow-[0_18px_36px_rgba(44,44,44,0.16)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/62">
              Venga Co. / Spain
            </p>
            <h3 className="mt-5 text-4xl leading-[1.02]">{title}</h3>
            <p className="mt-6 max-w-md text-sm leading-7 text-white/74">
              {description}
            </p>
          </div>

          <div className="grid gap-4">
            <div className="border border-[#2C2C2C]/10 bg-[#FCFAF6] p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B68A5A]">
                Focus
              </p>
              <p
                className="mt-3 text-2xl leading-tight text-[#2C2C2C]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Preparation that feels calm, warm, and easy to follow.
              </p>
            </div>
            <div className="border border-[#B68A5A]/14 bg-[#B68A5A] p-5 text-white">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/72">
                Destinations
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {badges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-white/18 bg-white/10 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 border-t border-[#2C2C2C]/10 pt-5 sm:grid-cols-3">
          {["Before arrival", "Arrival week", "Settling in"].map((item) => (
            <p
              key={item}
              className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2C2C2C]/62"
            >
              {item}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

export default VisualShowcase;
