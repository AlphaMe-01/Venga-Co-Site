function PageHero({
  eyebrow,
  title,
  description,
}) {
  return (
    <section className="border-b border-white/12 bg-[#171717] pt-8 text-white">
      <div className="section-shell-wide">
        <div className="mt-6 border-t border-white/12 pb-20 pt-14 sm:pb-24 sm:pt-16">
          <div data-reveal="up" className="max-w-[78rem]">
            <span className="eyebrow">{eyebrow}</span>
            <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B68A5A]">
              Guidance, coordination, and administrative support for moving to Spain
            </p>
            <h1 className="mt-5 max-w-[22ch] text-balance text-[3.25rem] leading-[0.94] text-white sm:text-[4.15rem] lg:text-[4.7rem] xl:text-[4.95rem]">
              {title}
            </h1>
            <p className="mt-6 max-w-[46rem] text-balance text-base leading-[1.9] text-white/72 sm:text-[1.06rem]">
              {description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PageHero;
