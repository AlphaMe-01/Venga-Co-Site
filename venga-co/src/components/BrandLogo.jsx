function BrandLogo({
  dark = false,
  compact = false,
  glow = false,
  className = "",
}) {
  return (
    <div
      className={[
        "brand-logo",
        dark ? "brand-logo-dark" : "brand-logo-light",
        glow ? "brand-logo-glow" : "",
        compact ? "brand-logo-compact" : "",
        className,
      ].join(" ")}
    >
      <div className="brand-logo-wordmark">Venga Co.</div>
      <div className="brand-logo-detail">
        <span className="brand-logo-rule" />
        <span className="brand-logo-dot" />
        <span className="brand-logo-rule" />
      </div>
      <div className="brand-logo-subtitle">Spain relocation support</div>
    </div>
  );
}

export default BrandLogo;
