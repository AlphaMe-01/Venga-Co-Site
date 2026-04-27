import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import SectionHeader from "../components/SectionHeader";
import CTASection from "../components/CTASection";
import {
  services,
  serviceDisclaimer,
  testimonials,
  whyChoosePoints,
} from "../data/siteContent";

function HomePage() {
  const consultationImage = "/images/venga-consultation.png";
  const summaryItems = [
    {
      title: "Clarify",
      description:
        "Understand the order of steps, what to prepare, and where to focus first.",
    },
    {
      title: "Organize",
      description:
        "Keep documents, appointments, and travel details moving in a more structured way.",
    },
    {
      title: "Settle",
      description:
        "Arrive with more confidence, a first-week plan, and steady support around the transition.",
    },
  ];
  const featuredHomeServiceTitles = [
    "Application Process Guidance",
    "Personalized Document Checklist",
    "Education Placement Support",
    "Apartment Search Support",
    "NIE Guidance",
    "Empadronamiento Guidance",
    "First-Week Settlement Support",
    "WhatsApp / Email Support",
  ];

  const homeServices = featuredHomeServiceTitles
    .map((title) => services.find((service) => service.title === title))
    .filter(Boolean);

  return (
    <>
      <Hero />

      <section className="py-24">
        <div className="section-shell">
          <div className="grid gap-11 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div data-reveal="up">
              <SectionHeader
                eyebrow="What Venga Co. does"
                title="We turn a confusing move into a clearer, more manageable plan."
                description="Venga Co. supports people relocating to Spain through guidance, coordination, and practical administrative help before departure and after arrival."
              />
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {summaryItems.map((item, index) => (
                <article
                  key={item.title}
                  data-reveal="up"
                  style={{ "--reveal-delay": `${index * 80}ms` }}
                  className="border-t border-[#2C2C2C]/12 pt-4"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B68A5A]">
                    0{index + 1}
                  </p>
                  <h3 className="mt-3 text-[2rem] leading-[1.06] text-[#2C2C2C] sm:text-[2.125rem]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#2C2C2C]/72">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div
            data-reveal="up"
            className="section-panel mt-10 bg-[#F1E7DA] px-6 py-5 text-sm leading-7 text-[#2C2C2C]/72"
          >
            <p>{serviceDisclaimer}</p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-[1.18fr_0.82fr] lg:items-stretch">
            <div
              data-reveal="scale"
              className="overflow-hidden border border-[#2C2C2C]/10 bg-white lg:min-h-full"
            >
              <img
                src={consultationImage}
                alt="Two women sitting at a table during a Venga Co. relocation support consultation."
                className="h-full min-h-full w-full object-cover"
              />
            </div>

            <div
              data-reveal="up"
              style={{ "--reveal-delay": "120ms" }}
              className="section-panel flex h-full flex-col justify-between px-6 py-7 sm:px-8"
            >
              <div>
                <span className="eyebrow">Real support</span>
                <h3 className="mt-6 max-w-[12ch] text-4xl leading-[0.98] text-[#2C2C2C]">
                  Every move starts with a real conversation.
                </h3>
                <p className="mt-5 max-w-lg text-sm leading-8 text-[#2C2C2C]/72 sm:text-base">
                  The process feels lighter when you can talk things through,
                  ask questions, and build a plan with someone who understands
                  how overwhelming a move can feel.
                </p>
              </div>

              <div className="mt-8 border-t border-[#2C2C2C]/10 pt-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B68A5A]">
                  Consultation-led support
                </p>
                <p className="mt-3 text-sm leading-7 text-[#2C2C2C]/70">
                  Practical guidance, calm communication, and a clearer next step.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="section-shell">
          <div data-reveal="up">
            <SectionHeader
              eyebrow="Our services"
              title="Relocation support designed around real next steps."
              description="From understanding documents to preparing for your first week in Spain, the support stays practical and easy to follow."
            />
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {homeServices.map((service, index) => (
              <article
                key={service.title}
                data-reveal="up"
                style={{ "--reveal-delay": `${80 + index * 60}ms` }}
                className="lift-card group flex h-full flex-col justify-between border border-[#2C2C2C]/10 bg-[#FCFAF6]/92 p-5 shadow-[0_18px_32px_rgba(23,23,23,0.06)] sm:p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B68A5A]">
                        [{String(index + 1).padStart(2, "0")}] Service
                      </p>
                      <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2C2C2C]/42">
                        Guidance and coordination
                      </p>
                    </div>
                    <span
                      className="text-[2.6rem] leading-none text-[#B68A5A]/18 sm:text-[2.9rem]"
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-5 max-w-[10ch] text-[1.7rem] leading-[1.04] text-[#2C2C2C] sm:text-[1.9rem]">
                    {service.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-sm leading-7 text-[#2C2C2C]/72">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="h-px w-full bg-[#2C2C2C]/10 transition-colors group-hover:bg-[#B68A5A]/26" />
                  <div className="mt-3 flex items-center justify-between gap-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2C2C2C]/44">
                      Practical relocation support
                    </p>
                    <span className="editorial-link !gap-3 !text-[10px] text-[#2C2C2C]/68 group-hover:text-[#B68A5A]">
                      Learn More
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8">
            <Link
              to="/services"
              className="editorial-link text-[#2C2C2C] hover:text-[#B68A5A]"
            >
              Explore All Services
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F1E9] py-24">
        <div className="section-shell">
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
            <SectionHeader
              eyebrow="Why choose Venga Co."
              title="Warm, trustworthy support without the overwhelm."
              description="The brand is built to help people feel informed, supported, and less alone while navigating a major move."
            />

            <div className="border-t border-[#2C2C2C]/12">
              {whyChoosePoints.map((point, index) => (
                <article
                  key={point.title}
                  data-reveal="up"
                  style={{ "--reveal-delay": `${index * 80}ms` }}
                  className="grid gap-4 border-b border-[#2C2C2C]/12 py-6 md:grid-cols-[4rem_0.78fr_1.22fr] md:items-start"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B68A5A]">
                    0{index + 1}
                  </p>
                  <h3 className="max-w-[10ch] text-[1.95rem] leading-[1.04] text-[#2C2C2C] sm:text-[2.15rem]">
                    {point.title}
                  </h3>
                  <p className="max-w-xl text-sm leading-7 text-[#2C2C2C]/72 sm:text-base">
                    {point.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#171717] py-20 text-white">
        <div className="section-shell-wide">
          <div className="grid gap-8 lg:grid-cols-[0.58fr_1.42fr] lg:items-start">
            <div data-reveal="up">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B68A5A]">
                Testimonials
              </p>
              <h2 className="mt-4 max-w-[9ch] text-[2.55rem] leading-[0.95] text-white sm:text-[3rem] lg:text-[3.35rem]">
                Support that feels calm, clear, and personal.
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-7 text-white/66">
                Placeholder reflections styled around the student relocation
                experience, so the tone stays aligned with the audience you
                want to reach first.
              </p>
            </div>

            <div className="border-t border-white/12">
              {testimonials.map((testimonial, index) => (
                <article
                  key={testimonial.quote}
                  data-reveal="up"
                  style={{ "--reveal-delay": `${index * 80}ms` }}
                  className="grid gap-4 border-b border-white/12 py-5 md:grid-cols-[2.75rem_minmax(0,1.45fr)_minmax(0,0.7fr)] md:items-start md:gap-5"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B68A5A]">
                    0{index + 1}
                  </p>

                  <blockquote className="max-w-none text-[1.45rem] leading-[1.12] text-white sm:text-[1.62rem] lg:text-[1.82rem]">
                    “{testimonial.quote}”
                  </blockquote>

                  <div className="pt-1 md:text-right">
                    <p className="text-[0.96rem] font-semibold text-white">
                      {testimonial.name}
                    </p>
                    <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B68A5A]">
                      {testimonial.role}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to feel more prepared for your move to Spain?"
        description="Start with a consultation, get matched to the right support package, and move forward with a plan that feels clear and realistic."
      />
    </>
  );
}

export default HomePage;
