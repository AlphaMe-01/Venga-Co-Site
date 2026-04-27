function MarqueeStrip({ items, dark = false, className = "" }) {
  const repeatedItems = [...items, ...items];

  return (
    <div
      data-reveal="up"
      className={[
        "marquee-shell",
        dark ? "text-white/70" : "marquee-shell-light text-[#2C2C2C]/68",
        className,
      ].join(" ")}
    >
      <div className="marquee-track">
        {repeatedItems.map((item, index) => (
          <span key={`${item}-${index}`} className="marquee-item">
            <span className="marquee-dot" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default MarqueeStrip;
