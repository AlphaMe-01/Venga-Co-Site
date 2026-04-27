import CTASection from "../components/CTASection";
import PageHero from "../components/PageHero";
import PackageCard from "../components/PackageCard";
import SectionHeader from "../components/SectionHeader";
import { packagePlans } from "../data/siteContent";

function PackagesPage() {
  return (
    <>
      <PageHero
        eyebrow="Packages"
        title="Choose the level of support that matches your move."
        description="Whether you want light guidance or close transition support, each package is designed to help your relocation to Spain feel more structured and less stressful."
        primaryCta={{ label: "Book a Consultation", to: "/contact" }}
        secondaryCta={{ label: "How It Works", to: "/how-it-works" }}
        badges={["Starter", "Standard", "Premium"]}
        visualTitle="Flexible support packages for different relocation needs."
        visualDescription="Every package begins with understanding your move, then shaping the support around your priorities, timeline, and destination in Spain."
      />

      <section className="bg-[#F6F1E9] py-20">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr]">
            <SectionHeader
              eyebrow="Package options"
              title="From independent planning to full transition support."
              description="Prices are not listed publicly yet. The right package and final scope are confirmed after consultation."
            />

            <div className="grid gap-5 border-t border-[#2C2C2C]/12 pt-6 sm:grid-cols-3">
              {[
                "Choose the level of structure you need.",
                "Start with a consultation before scope is confirmed.",
                "Keep support aligned to your timeline and city.",
              ].map((point, index) => (
                <article
                  key={point}
                  data-reveal="up"
                  style={{ "--reveal-delay": `${index * 80}ms` }}
                  className="transition-transform duration-300 hover:-translate-y-1"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B68A5A]">
                    0{index + 1}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-[#2C2C2C]/72">
                    {point}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-12 grid gap-5 xl:grid-cols-3">
            {packagePlans.map((plan, index) => (
              <PackageCard
                key={plan.name}
                index={index + 1}
                name={plan.name}
                label={plan.label}
                description={plan.description}
                includes={plan.includes}
                featured={plan.featured}
              />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Not sure which package is right for you?"
        description="Start with a consultation and Venga Co. can recommend the level of support that fits your move, timeline, and confidence level."
      />
    </>
  );
}

export default PackagesPage;
