import CTASection from "../components/CTASection";
import FAQAccordion from "../components/FAQAccordion";
import SectionHeader from "../components/SectionHeader";
import { faqItems } from "../data/siteContent";

function FAQPage() {
  return (
    <>
      <section className="bg-[#F6F1E9] py-20">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
          <div className="space-y-8">
            <SectionHeader
              eyebrow="Frequently asked questions"
              title="Common questions from future clients"
              description="If you still have questions after reading these, the contact page is the best next step."
            />

            <div
              data-reveal="up"
              className="border border-[#2C2C2C]/12 bg-white p-6 text-sm leading-7 text-[#2C2C2C]/74"
            >
              Venga Co. provides relocation guidance, coordination, and
              administrative support only. When a decision requires legal,
              immigration, brokerage, or official government authority, clients
              should speak directly with the relevant licensed professional or
              institution.
            </div>
          </div>

          <div data-reveal="up" style={{ "--reveal-delay": "120ms" }} className="lg:pt-3">
            <FAQAccordion items={faqItems} />
          </div>
        </div>
      </section>

      <CTASection
        title="Still unsure about the process?"
        description="Reach out through the intake form and Venga Co. can help you understand the best next step for your move."
      />
    </>
  );
}

export default FAQPage;
