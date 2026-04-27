import { Link } from "react-router-dom";

function PackageCard({ name, label, description, includes, featured, index }) {
  return (
    <article
      data-reveal="scale"
      style={{ "--reveal-delay": `${index * 90}ms` }}
      className={[
        "lift-card flex h-full flex-col border p-7",
        featured ? "lift-card-dark" : "",
        featured
          ? "border-[#2C2C2C] bg-[#2C2C2C] text-white"
          : "border-[#2C2C2C]/10 bg-[#FCFAF6] text-[#2C2C2C]",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p
            className={[
              "text-[11px] font-semibold uppercase tracking-[0.22em]",
              featured ? "text-white/68" : "text-[#B68A5A]",
            ].join(" ")}
          >
            {index ? `[${String(index).padStart(2, "0")}] ` : null}
            {label}
          </p>
          <h3 className="mt-4 text-4xl leading-[0.98]">{name}</h3>
        </div>
        {featured ? (
          <span className="border border-white/16 bg-white/8 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
            Most Popular
          </span>
        ) : null}
      </div>

      <p
        className={[
          "mt-6 min-h-[72px] text-sm leading-7",
          featured ? "text-white/74" : "text-[#2C2C2C]/72",
        ].join(" ")}
      >
        {description}
      </p>

      <div
        className={[
          "mt-8 border px-5 py-5",
          featured
            ? "border-white/12 bg-white/6"
            : "border-[#B68A5A]/12 bg-[#F1E7DA]",
        ].join(" ")}
      >
        <p
          className={[
            "text-[11px] font-semibold uppercase tracking-[0.22em]",
            featured ? "text-white/70" : "text-[#B68A5A]",
          ].join(" ")}
        >
          Pricing
        </p>
        <p className="mt-3 text-base font-semibold">
          Price available after consultation.
        </p>
      </div>

      <ul
        className={[
          "mt-8 flex-1 space-y-3 text-sm leading-7",
          featured ? "text-white/76" : "text-[#2C2C2C]/76",
        ].join(" ")}
      >
        {includes.map((feature) => (
          <li key={feature} className="flex gap-3">
            <span
              className={[
                "mt-2 h-2.5 w-2.5 rounded-full",
                featured ? "bg-white" : "bg-[#B68A5A]",
              ].join(" ")}
            />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <Link
          to="/contact"
          className={`mono-button w-full ${featured ? "mono-button-light" : "mono-button-dark"}`}
        >
          Book a Consultation
        </Link>
      </div>
    </article>
  );
}

export default PackageCard;
