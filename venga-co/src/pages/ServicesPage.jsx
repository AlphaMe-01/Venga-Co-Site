import CTASection from "../components/CTASection";
import PageHero from "../components/PageHero";
import SectionHeader from "../components/SectionHeader";
import ServiceCard from "../components/ServiceCard";
import {
  educationPlacementSupport,
  services,
  serviceDisclaimer,
} from "../data/siteContent";

function ServicesPage() {
  const documentsImage = "/images/venga-documents.png";

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Support that helps each part of the move feel more manageable."
        description="Venga Co. offers practical relocation guidance, coordination, and administrative support for people preparing to move to Spain."
        primaryCta={{ label: "Book a Consultation", to: "/contact" }}
        secondaryCta={{ label: "View Packages", to: "/packages" }}
        badges={["Planning", "Housing", "Arrival"]}
        visualTitle="Support before departure, during planning, and after arrival."
        visualDescription="The service mix is designed to help clients understand the process, stay organized, and feel supported through the transition."
      />

      <section className="bg-[#F6F1E9] py-24">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
            <div className="lg:sticky lg:top-28">
              <SectionHeader
                eyebrow="Service menu"
                title="What Venga Co. can help you navigate"
                description="Each service is built around clarity, preparation, and reducing the stress of moving somewhere new."
              />
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {services.map((service, index) => (
                <ServiceCard
                  key={service.title}
                  index={index + 1}
                  title={service.title}
                  description={service.description}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white pb-24">
        <div className="section-shell">
          <div className="grid gap-5 lg:grid-cols-[0.94fr_1.06fr] lg:items-stretch">
            <div
              data-reveal="up"
              className="section-panel flex h-full flex-col px-6 py-7 sm:px-8"
            >
              <div>
                <span className="eyebrow">Document preparation</span>
                <h2 className="mt-5 max-w-[14ch] text-4xl leading-[0.94] text-[#2C2C2C] sm:text-[3.2rem]">
                  Support feels lighter when the paperwork is organized early.
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-[#2C2C2C]/72 sm:text-base">
                  Venga Co. helps clients bring more order to forms, supporting
                  documents, and application steps so each stage feels clearer
                  and less rushed.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {[
                    "Document checklists",
                    "Application prep",
                    "Submission guidance",
                  ].map((item) => (
                    <span
                      key={item}
                      className="border border-[#2C2C2C]/10 bg-white px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#2C2C2C]/72 sm:text-[11px]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 border-t border-[#2C2C2C]/10 pt-5">
                <span className="eyebrow">{educationPlacementSupport.eyebrow}</span>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-[#2C2C2C]/72 sm:text-[15px]">
                  {educationPlacementSupport.description}
                </p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {educationPlacementSupport.items.map((item, index) => (
                    <article
                      key={item}
                      data-reveal="up"
                      style={{ "--reveal-delay": `${index * 60}ms` }}
                      className="border border-[#2C2C2C]/10 bg-white px-4 py-4"
                    >
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B68A5A]">
                        0{index + 1}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-[#2C2C2C]/78">
                        {item}
                      </p>
                    </article>
                  ))}
                </div>

                <div className="mt-3 border border-[#B68A5A]/18 bg-[#F1E7DA] px-4 py-4 text-sm leading-6 text-[#2C2C2C]/76">
                  {educationPlacementSupport.note}
                </div>
              </div>
            </div>

            <div
              data-reveal="scale"
              style={{ "--reveal-delay": "100ms" }}
              className="overflow-hidden border border-[#2C2C2C]/10 bg-white"
            >
              <img
                src={documentsImage}
                alt="Close-up of documents and a passport being prepared for a move to Spain."
                className="h-full min-h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F1E9] py-24">
        <div className="section-shell">
          <div
            data-reveal="up"
            className="section-panel bg-[#F1E7DA] px-6 py-8 sm:px-8"
          >
            <span className="eyebrow">Important disclaimer</span>
            <p className="mt-5 max-w-4xl text-base leading-8 text-[#2C2C2C]/76">
              {serviceDisclaimer}
            </p>
          </div>
        </div>
      </section>

      <CTASection
        title="Need help deciding which support fits your move?"
        description="A consultation is the easiest way to talk through your timeline, your city, and the kind of help that would make the biggest difference."
      />
    </>
  );
}

export default ServicesPage;
