import CTASection from "../components/CTASection";

function AboutPage() {
  return (
    <>
      <section className="about-celebration-band border-b border-white/12 pt-8 text-white">
        <div className="section-shell-wide">
          <div className="mt-6 border-t border-white/12 pb-16 pt-12 sm:pb-24 sm:pt-16">
            <div data-reveal="up" className="max-w-[78rem]">
              <span className="eyebrow">About Venga Co.</span>
              <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B68A5A]">
                Guidance, coordination, and administrative support for moving to Spain
              </p>
              <h1 className="mt-5 max-w-[14ch] text-balance text-[2.75rem] leading-[0.96] text-white sm:max-w-[20ch] sm:text-[4.15rem] lg:text-[4.7rem] xl:text-[4.95rem]">
                Relocation support built to reduce confusion and increase confidence.
              </h1>
              <p className="mt-5 max-w-[32rem] text-balance text-[0.98rem] leading-[1.8] text-white/72 sm:mt-6 sm:max-w-[45rem] sm:text-[1.06rem] sm:leading-[1.9]">
                Venga Co. was created to help people feel less overwhelmed and
                more prepared when moving to Spain. The approach is warm,
                practical, and rooted in clear communication.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F1E9] py-20 text-[#2C2C2C]">
        <div className="section-shell">
          <div
            data-reveal="up"
            className="overflow-hidden border border-[#2C2C2C]/12 bg-[#FCFAF6] px-8 py-9 sm:px-10 lg:px-12"
          >
            <span className="eyebrow">About us</span>
            <div className="mt-6 border-t border-[#2C2C2C]/10 pt-6">
              <div className="max-w-4xl space-y-5 text-[0.98rem] leading-8 text-[#2C2C2C]/76 sm:text-[1.02rem]">
                <p>
                  Moving to Spain is often seen as the start of something
                  exciting. A new chapter filled with opportunities,
                  experiences, and growth. And in many ways, it is. But behind
                  that move, there is another side people do not always talk
                  about: the confusion, the delays, the uncertainty, and the
                  feeling of trying to figure everything out on your own.
                </p>
                <p>
                  We know this because we have lived it. From navigating
                  paperwork and processes to understanding how things actually
                  work here, there were moments where we felt lost,
                  overwhelmed, and unsure of what to do next. We made mistakes,
                  learned the hard way, and often wished we had someone to
                  guide us through it all.
                </p>
                <p>
                  That experience is what led to the creation of Venga Co. We
                  built this platform to make your journey smoother than ours
                  was. To give you the clarity, support, and honest guidance we
                  wish we had when we first arrived. Our goal is simple: to
                  help you move forward with confidence and avoid unnecessary
                  stress along the way.
                </p>
                <p>
                  Whether you are planning your move, already in Spain, or
                  trying to settle in, you do not have to do it alone. We are
                  here to simplify the process, guide you step by step, and
                  make this transition feel more manageable.
                </p>
                <p>
                  Because moving abroad is a big step, but with the right
                  support, it can feel exactly how it is meant to: exciting,
                  clear, and full of possibility.
                </p>
                <p className="pt-1 font-medium text-[#2C2C2C]">
                  Welcome to Venga Co. — where your next chapter begins.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="section-shell">
          <div className="grid gap-8 border-t border-[#2C2C2C]/12 pt-8 lg:grid-cols-3">
            {[
              {
                title: "Real-life guidance",
                body: "The support is built around the practical questions people actually ask before a move, from what to prepare first to what can wait.",
              },
              {
                title: "Practical support",
                body: "Venga Co. focuses on coordination, planning, and administrative support so clients feel steadier heading into Spain.",
              },
              {
                title: "Clear communication",
                body: "Every step should feel easier to follow. The tone is calm, direct, and supportive so clients know what to expect.",
              },
            ].map((item, index) => (
              <div
                key={item.title}
                data-reveal="up"
                style={{ "--reveal-delay": `${index * 80}ms` }}
                className="transition-transform duration-300 hover:-translate-y-1"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B68A5A]">
                  0{index + 1}
                </p>
                <h3 className="mt-4 text-3xl leading-tight text-[#2C2C2C]">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#2C2C2C]/72">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F6F1E9] py-20">
        <div className="section-shell">
          <div
            data-reveal="up"
            className="border border-[#2C2C2C]/12 bg-[#F1E7DA] px-8 py-8"
          >
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <span className="eyebrow">Important positioning</span>
                <h2 className="mt-6 max-w-[12ch] text-4xl leading-[0.98] text-[#2C2C2C]">
                  Guidance and support, not regulated professional services.
                </h2>
              </div>
              <div className="space-y-4 text-sm leading-7 text-[#2C2C2C]/74">
                <p>
                  Venga Co. is not an immigration law firm, travel agency, real
                  estate agency, or government office.
                </p>
                <p>
                  The business provides relocation guidance, coordination, and
                  administrative support only.
                </p>
                <p>
                  For legal, immigration, or regulated real estate decisions,
                  clients should speak directly with licensed professionals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Start your Spain move with more clarity."
        description="Share your timeline, destination, and goals, and Venga Co. can help you understand the next practical steps."
      />
    </>
  );
}

export default AboutPage;
