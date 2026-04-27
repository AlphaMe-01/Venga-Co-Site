import CTASection from "../components/CTASection";
import PageHero from "../components/PageHero";

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Venga Co."
        title="Relocation support built to reduce confusion and increase confidence."
        description="Venga Co. was created to help people feel less overwhelmed and more prepared when moving to Spain. The approach is warm, practical, and rooted in clear communication."
        primaryCta={{ label: "Get Started", to: "/contact" }}
        secondaryCta={{ label: "View Services", to: "/services" }}
        badges={["Support", "Clarity", "Preparation"]}
        visualTitle="Support created for the real-life pressure of moving abroad."
        visualDescription="The founders understand how exciting and overwhelming a move can feel when you are arriving in a new country and trying to make sense of unfamiliar systems."
      />

      <section className="bg-[#F6F1E9] py-20 text-[#2C2C2C]">
        <div className="section-shell">
          <div
            data-reveal="up"
            className="overflow-hidden border border-[#2C2C2C]/12 bg-[#FCFAF6] px-8 py-10 sm:px-10 lg:px-12"
          >
            <span className="eyebrow">About us</span>
            <div className="mt-8 border-t border-[#2C2C2C]/10 pt-8">
              <p
                className="max-w-none text-[1.9rem] leading-[1.45] text-[#2C2C2C] sm:text-[2.2rem] lg:text-[2.55rem]"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                Venga Co. was created to help people feel less confused and more
                prepared when moving to Spain. The founders understand how
                overwhelming it can feel to arrive in a new country and try to
                make sense of unfamiliar systems.
              </p>
              <p
                className="mt-8 max-w-5xl text-base leading-8 text-[#2C2C2C]/72 sm:text-lg"
              >
                The focus is clear communication, practical support, and
                guidance that feels human. Venga Co. is not a law firm, travel
                agency, or real estate agency. The role is to help clients feel
                more organized, more informed, and less alone.
              </p>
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
