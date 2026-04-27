function ServiceCard({ title, description, index, dark = false, compact = false }) {
  return (
    <article
      data-reveal="up"
      style={index ? { "--reveal-delay": `${index * 70}ms` } : undefined}
      className={[
        "lift-card group flex h-full flex-col justify-between overflow-hidden border p-6 sm:p-7",
        dark
          ? "border-white/14 bg-[#171717] text-white"
          : "border-[#2C2C2C]/10 bg-[#FCFAF6] text-[#2C2C2C]",
      ].join(" ")}
    >
      <div className="space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p
              className={[
                "text-[11px] font-semibold uppercase tracking-[0.22em]",
                dark ? "text-[#B68A5A]" : "text-[#B68A5A]",
              ].join(" ")}
            >
              {index ? `[${String(index).padStart(2, "0")}] ` : null}
              Service
            </p>
            <p
              className={[
                "mt-3 text-[11px] font-semibold uppercase tracking-[0.2em]",
                dark ? "text-white/42" : "text-[#2C2C2C]/42",
              ].join(" ")}
            >
              Guidance and coordination
            </p>
          </div>
          <span
            className={[
              compact ? "text-4xl" : "text-5xl",
              "leading-none",
              dark ? "text-white/10" : "text-[#B68A5A]/18",
            ].join(" ")}
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {index ? String(index).padStart(2, "0") : "+"}
          </span>
        </div>

        <div>
          <h3
            className={[
              compact ? "text-[1.9rem] sm:text-[2.15rem]" : "text-[2.2rem] sm:text-[2.6rem]",
              "max-w-[11ch] leading-[1.02]",
              dark ? "text-white" : "text-[#2C2C2C]",
            ].join(" ")}
          >
            {title}
          </h3>
          <p
            className={[
              "mt-5 max-w-xl text-sm leading-7 sm:text-base",
              dark ? "text-white/72" : "text-[#2C2C2C]/72",
            ].join(" ")}
          >
            {description}
          </p>
        </div>
      </div>

      <div className="mt-8">
        <div
          className={[
            "h-px w-full transition-colors",
            dark
              ? "bg-white/10 group-hover:bg-[#B68A5A]/36"
              : "bg-[#2C2C2C]/10 group-hover:bg-[#B68A5A]/24",
          ].join(" ")}
        />
        <div className="mt-5 flex items-center justify-between gap-4">
          <p
            className={[
              "text-[11px] font-semibold uppercase tracking-[0.18em]",
              dark ? "text-white/48" : "text-[#2C2C2C]/44",
            ].join(" ")}
          >
            Practical relocation support
          </p>
          <span
            className={[
              "editorial-link !gap-3 !text-[10px]",
              dark ? "text-white/72 group-hover:text-[#B68A5A]" : "text-[#2C2C2C]/68 group-hover:text-[#B68A5A]",
            ].join(" ")}
          >
            Learn More
          </span>
        </div>
      </div>
    </article>
  );
}

export default ServiceCard;
