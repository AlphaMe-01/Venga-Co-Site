function TestimonialCard({ quote, name, role, dark = false }) {
  return (
    <article
      data-reveal="scale"
      className={[
        "lift-card rounded-none border p-8",
        dark ? "lift-card-dark" : "",
        dark
          ? "border-white/14 bg-transparent text-white"
          : "border-[#2C2C2C]/10 bg-[#FCFAF6] text-[#2C2C2C]",
      ].join(" ")}
    >
      <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B68A5A]">
        Placeholder testimonial
      </span>
      <p
        className={[
          "mt-6 text-2xl leading-[1.35]",
          dark ? "text-white" : "text-[#2C2C2C]",
        ].join(" ")}
        style={{ fontFamily: "var(--font-serif)" }}
      >
        &ldquo;{quote}&rdquo;
      </p>
      <div
        className={[
          "mt-8 border-t pt-5",
          dark ? "border-white/12" : "border-[#2C2C2C]/10",
        ].join(" ")}
      >
        <p className={["font-semibold", dark ? "text-white" : "text-[#2C2C2C]"].join(" ")}>
          {name}
        </p>
        <p
          className={[
            "mt-1 text-sm uppercase tracking-[0.14em]",
            dark ? "text-[#B68A5A]" : "text-[#2C2C2C]/55",
          ].join(" ")}
        >
          {role}
        </p>
      </div>
    </article>
  );
}

export default TestimonialCard;
