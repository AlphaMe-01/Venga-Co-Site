import ContactForm from "../components/ContactForm";
import { contactDetails, footerDisclaimer } from "../data/siteContent";

function ContactPage() {
  return (
    <>
      <section className="contact-consultation-band border-b border-white/12 pt-8 text-white">
        <div className="section-shell-wide">
          <div className="mt-6 border-t border-white/12 pb-16 pt-12 sm:pb-24 sm:pt-16">
            <div data-reveal="up" className="max-w-[78rem]">
              <span className="eyebrow">Contact</span>
              <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B68A5A]">
                Consultation, intake, and practical next steps
              </p>
              <h1 className="mt-5 max-w-[13ch] text-balance text-[2.75rem] leading-[0.96] text-white sm:max-w-[18ch] sm:text-[4.15rem] lg:text-[4.7rem] xl:text-[4.95rem]">
                Start your relocation request.
              </h1>
              <p className="mt-5 max-w-[31rem] text-balance text-[0.98rem] leading-[1.8] text-white/72 sm:mt-6 sm:max-w-[45rem] sm:text-[1.06rem] sm:leading-[1.9]">
                Share your timeline, your destination, and the kind of support
                you need. From there, Venga Co. can guide you toward the next
                practical step.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F1E9] py-20">
        <div className="section-shell grid gap-8 xl:grid-cols-[1.15fr_0.85fr]">
          <ContactForm />

          <aside className="space-y-5">
            <div
              data-reveal="up"
              style={{ "--reveal-delay": "120ms" }}
              className="border border-[#2C2C2C]/12 bg-white p-6"
            >
              <span className="eyebrow">Direct contact</span>
              <div className="mt-6 space-y-4 text-sm leading-7 text-[#2C2C2C]/76">
                <p>
                  <span className="font-semibold text-[#2C2C2C]">Email:</span>{" "}
                  {contactDetails.email}
                </p>
                <p>
                  <span className="font-semibold text-[#2C2C2C]">Instagram:</span>{" "}
                  {contactDetails.instagram}
                </p>
                <p>
                  <span className="font-semibold text-[#2C2C2C]">TikTok:</span>{" "}
                  {contactDetails.tiktok}
                </p>
              </div>
            </div>

            <div
              data-reveal="up"
              style={{ "--reveal-delay": "220ms" }}
              className="border border-[#2C2C2C]/12 bg-[#FCFAF6] p-6"
            >
              <span className="eyebrow">What happens next</span>
              <ul className="mt-6 space-y-4 text-sm leading-7 text-[#2C2C2C]/76">
                <li className="flex gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B68A5A]">
                    [01]
                  </span>
                  <span>Your intake details help shape the consultation.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B68A5A]">
                    [02]
                  </span>
                  <span>You discuss your timeline, city, and support goals.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B68A5A]">
                    [03]
                  </span>
                  <span>You get matched to the package that fits your move.</span>
                </li>
              </ul>
            </div>

            <div
              data-reveal="up"
              style={{ "--reveal-delay": "320ms" }}
              className="border border-[#2C2C2C]/12 bg-[#F1E7DA] p-6 text-sm leading-7 text-[#2C2C2C]/76"
            >
              <p>{footerDisclaimer}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

export default ContactPage;
