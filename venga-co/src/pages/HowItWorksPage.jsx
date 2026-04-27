import CTASection from "../components/CTASection";
import PageHero from "../components/PageHero";
import SectionHeader from "../components/SectionHeader";
import { processSteps } from "../data/siteContent";

function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="A simple, supportive process from planning to arrival."
        description="The goal is to make your next steps feel clear, practical, and manageable so you can focus on the move itself."
        primaryCta={{ label: "Start the Intake Form", to: "/contact" }}
        secondaryCta={{ label: "View Packages", to: "/packages" }}
        badges={["Plan", "Prepare", "Arrive"]}
        visualTitle="One clear path from first inquiry to smoother arrival."
        visualDescription="Each step helps create structure around the move so clients know what to do, what to prepare, and where support fits in."
      />

      <section className="bg-[#F6F1E9] py-20">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr]">
            <SectionHeader
              eyebrow="Step by step"
              title="What the relocation support journey looks like"
              description="Every move is different, but the overall process is designed to stay simple, transparent, and easy to follow."
            />

            <div className="border-t border-[#2C2C2C]/12 pt-6">
              <p className="max-w-xl text-base leading-8 text-[#2C2C2C]/72">
                The process is built to reduce confusion at each stage: first
                by understanding your move, then by organizing the right
                documents, travel planning, arrival support, and early
                settlement priorities.
              </p>
            </div>
          </div>

          <div className="mt-12">
            {processSteps.map((step) => (
              <div
                key={step.step}
                data-reveal="up"
                style={{ "--reveal-delay": `${(Number(step.step) - 1) * 70}ms` }}
                className="numbered-row lg:grid-cols-[5rem_0.9fr_1.1fr]"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B68A5A]">
                  [{String(step.step).padStart(2, "0")}]
                </p>
                <h3 className="max-w-[11ch] text-4xl leading-[1.02] text-[#2C2C2C]">
                  {step.title}
                </h3>
                <p className="max-w-xl text-base leading-8 text-[#2C2C2C]/72">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Take the first step toward a smoother move."
        description="Once the intake form is submitted, the consultation can focus on what matters most for your city, timeline, and priorities."
      />
    </>
  );
}

export default HowItWorksPage;
