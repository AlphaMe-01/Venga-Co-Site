function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}) {
  const alignmentClasses =
    align === "center" ? "mx-auto text-center items-center" : "items-start";

  return (
    <div
      data-reveal="up"
      className={`flex max-w-4xl flex-col gap-5 ${alignmentClasses} ${className}`}
    >
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h2 className="max-w-[19ch] text-4xl leading-[0.95] text-[#2C2C2C] sm:text-6xl xl:text-[4.1rem]">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-base leading-8 text-[#2C2C2C]/72 sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export default SectionHeader;
