import { useState } from "react";

const recipientEmail = "vengaco.team@outlook.com";
const formEndpoint = `https://formsubmit.co/ajax/${recipientEmail}`;

const initialFormState = {
  fullName: "",
  email: "",
  whatsapp: "",
  currentCountry: "",
  nationality: "",
  age: "",
  purpose: "",
  desiredCity: "",
  arrivalDate: "",
  hasVisa: "",
  helpNeeded: "",
  preferredPackage: "",
  notes: "",
};

function ContactForm() {
  const [formState, setFormState] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState("idle");

  function updateField(event) {
    const { name, value } = event.target;

    setFormState((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: "",
    }));

    if (submitState !== "idle") {
      setSubmitState("idle");
    }
  }

  function validate(values) {
    const nextErrors = {};

    if (!values.fullName.trim()) nextErrors.fullName = "Please enter your full name.";
    if (!values.email.trim()) nextErrors.email = "Please enter your email.";
    if (values.email && !/^\S+@\S+\.\S+$/.test(values.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!values.whatsapp.trim()) {
      nextErrors.whatsapp = "Please add a WhatsApp number.";
    }
    if (!values.currentCountry.trim()) {
      nextErrors.currentCountry = "Please enter your current country.";
    }
    if (!values.nationality.trim()) {
      nextErrors.nationality = "Please enter your nationality.";
    }
    if (!values.age.trim()) {
      nextErrors.age = "Please enter your age.";
    } else if (!/^\d+$/.test(values.age) || Number(values.age) <= 0) {
      nextErrors.age = "Please enter a valid age.";
    }
    if (!values.purpose.trim()) nextErrors.purpose = "Please select your purpose.";
    if (!values.desiredCity.trim()) {
      nextErrors.desiredCity = "Please enter your desired city in Spain.";
    }
    if (!values.arrivalDate.trim()) {
      nextErrors.arrivalDate = "Please enter your expected arrival date.";
    }
    if (!values.hasVisa.trim()) nextErrors.hasVisa = "Please select a visa status.";
    if (!values.helpNeeded.trim()) {
      nextErrors.helpNeeded = "Please tell us what help you need.";
    }
    if (!values.preferredPackage.trim()) {
      nextErrors.preferredPackage = "Please select a preferred package.";
    }

    return nextErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validate(formState);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitState("idle");
      return;
    }

    setSubmitState("submitting");

    const formData = new FormData(event.currentTarget);
    formData.append("_subject", "New Venga Co. relocation request");
    formData.append("_template", "table");
    formData.append("_replyto", formState.email);

    if (typeof window !== "undefined") {
      formData.append("_url", window.location.href);
    }

    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok || payload.success === false) {
        throw new Error(payload.message || "Unable to send the form right now.");
      }

      setSubmitState("success");
      setFormState(initialFormState);
      setErrors({});
      event.currentTarget.reset();
    } catch (error) {
      console.error(error);
      setSubmitState("error");
    }
  }

  return (
    <div
      data-reveal="up"
      className="border border-[#2C2C2C]/12 bg-[#FCFAF6] p-6 sm:p-8"
    >
      <div className="max-w-xl">
        <span className="eyebrow">Relocation intake form</span>
        <h2 className="mt-5 text-4xl leading-tight text-[#2C2C2C]">
          Tell us about your move
        </h2>
        <p className="mt-5 text-sm leading-7 text-[#2C2C2C]/72">
          Share your plans and we&apos;ll have the right context for a productive
          consultation.
        </p>
      </div>

      {submitState === "success" ? (
        <div
          className="mt-6 border border-[#B68A5A]/24 bg-[#F1E7DA] px-5 py-4 text-sm font-medium leading-7 text-[#2C2C2C]"
          aria-live="polite"
        >
          Thank you. Your relocation request has been sent, and Venga Co. will
          follow up with next steps.
        </div>
      ) : null}

      {submitState === "error" ? (
        <div
          className="mt-6 border border-[#2C2C2C]/12 bg-white px-5 py-4 text-sm font-medium leading-7 text-[#2C2C2C]"
          aria-live="polite"
        >
          Your request could not be sent right now. Please try again or email{" "}
          <a className="underline underline-offset-4" href={`mailto:${recipientEmail}`}>
            {recipientEmail}
          </a>{" "}
          directly.
        </div>
      ) : null}

      <form className="mt-8 grid gap-5 md:grid-cols-2" onSubmit={handleSubmit} noValidate>
        <div
          aria-hidden="true"
          className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
        >
          <label htmlFor="contact-website-field">Leave this field empty</label>
          <input
            id="contact-website-field"
            type="text"
            name="_honey"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <label className="grid gap-2 text-sm font-semibold text-[#2C2C2C]">
          Full name
          <input
            type="text"
            name="fullName"
            value={formState.fullName}
            onChange={updateField}
            className="mono-field text-sm"
            placeholder="Your full name"
          />
          {errors.fullName ? (
            <span className="text-xs font-medium text-[#B68A5A]">{errors.fullName}</span>
          ) : null}
        </label>

        <label className="grid gap-2 text-sm font-semibold text-[#2C2C2C]">
          Email
          <input
            type="email"
            name="email"
            value={formState.email}
            onChange={updateField}
            className="mono-field text-sm"
            placeholder="you@example.com"
          />
          {errors.email ? (
            <span className="text-xs font-medium text-[#B68A5A]">{errors.email}</span>
          ) : null}
        </label>

        <label className="grid gap-2 text-sm font-semibold text-[#2C2C2C]">
          WhatsApp number
          <input
            type="tel"
            name="whatsapp"
            value={formState.whatsapp}
            onChange={updateField}
            className="mono-field text-sm"
            placeholder="+34 ..."
          />
          {errors.whatsapp ? (
            <span className="text-xs font-medium text-[#B68A5A]">{errors.whatsapp}</span>
          ) : null}
        </label>

        <label className="grid gap-2 text-sm font-semibold text-[#2C2C2C]">
          Current country
          <input
            type="text"
            name="currentCountry"
            value={formState.currentCountry}
            onChange={updateField}
            className="mono-field text-sm"
            placeholder="Current country"
          />
          {errors.currentCountry ? (
            <span className="text-xs font-medium text-[#B68A5A]">
              {errors.currentCountry}
            </span>
          ) : null}
        </label>

        <label className="grid gap-2 text-sm font-semibold text-[#2C2C2C]">
          Nationality
          <input
            type="text"
            name="nationality"
            value={formState.nationality}
            onChange={updateField}
            className="mono-field text-sm"
            placeholder="Nationality"
          />
          {errors.nationality ? (
            <span className="text-xs font-medium text-[#B68A5A]">
              {errors.nationality}
            </span>
          ) : null}
        </label>

        <label className="grid gap-2 text-sm font-semibold text-[#2C2C2C]">
          Age
          <input
            type="number"
            min="1"
            name="age"
            value={formState.age}
            onChange={updateField}
            className="mono-field text-sm"
            placeholder="Age"
          />
          {errors.age ? (
            <span className="text-xs font-medium text-[#B68A5A]">{errors.age}</span>
          ) : null}
        </label>

        <label className="grid gap-2 text-sm font-semibold text-[#2C2C2C]">
          Purpose of moving to Spain
          <select
            name="purpose"
            value={formState.purpose}
            onChange={updateField}
            className="mono-field text-sm"
          >
            <option value="">Select one</option>
            <option value="study">Study</option>
            <option value="work">Work</option>
            <option value="athletics">Athletics</option>
            <option value="lifestyle">Lifestyle</option>
            <option value="other">Other</option>
          </select>
          {errors.purpose ? (
            <span className="text-xs font-medium text-[#B68A5A]">{errors.purpose}</span>
          ) : null}
        </label>

        <label className="grid gap-2 text-sm font-semibold text-[#2C2C2C]">
          Desired city in Spain
          <input
            type="text"
            name="desiredCity"
            value={formState.desiredCity}
            onChange={updateField}
            className="mono-field text-sm"
            placeholder="Madrid, Barcelona, Valencia..."
          />
          {errors.desiredCity ? (
            <span className="text-xs font-medium text-[#B68A5A]">
              {errors.desiredCity}
            </span>
          ) : null}
        </label>

        <label className="grid gap-2 text-sm font-semibold text-[#2C2C2C]">
          Expected arrival date
          <input
            type="date"
            name="arrivalDate"
            value={formState.arrivalDate}
            onChange={updateField}
            className="mono-field text-sm"
          />
          {errors.arrivalDate ? (
            <span className="text-xs font-medium text-[#B68A5A]">
              {errors.arrivalDate}
            </span>
          ) : null}
        </label>

        <label className="grid gap-2 text-sm font-semibold text-[#2C2C2C]">
          Do you already have a visa?
          <select
            name="hasVisa"
            value={formState.hasVisa}
            onChange={updateField}
            className="mono-field text-sm"
          >
            <option value="">Select one</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
            <option value="in-progress">In progress</option>
            <option value="not-sure">Not sure</option>
          </select>
          {errors.hasVisa ? (
            <span className="text-xs font-medium text-[#B68A5A]">{errors.hasVisa}</span>
          ) : null}
        </label>

        <label className="grid gap-2 text-sm font-semibold text-[#2C2C2C]">
          Preferred package
          <select
            name="preferredPackage"
            value={formState.preferredPackage}
            onChange={updateField}
            className="mono-field text-sm"
          >
            <option value="">Select one</option>
            <option value="starter">Starter Package</option>
            <option value="standard">Standard Package</option>
            <option value="premium">Premium Package</option>
            <option value="not-sure">Not sure yet</option>
          </select>
          {errors.preferredPackage ? (
            <span className="text-xs font-medium text-[#B68A5A]">
              {errors.preferredPackage}
            </span>
          ) : null}
        </label>

        <label className="grid gap-2 text-sm font-semibold text-[#2C2C2C] md:col-span-2">
          What help do you need?
          <textarea
            name="helpNeeded"
            value={formState.helpNeeded}
            onChange={updateField}
            rows="4"
            className="mono-field text-sm"
            placeholder="Tell us what kind of support would make your move easier."
          />
          {errors.helpNeeded ? (
            <span className="text-xs font-medium text-[#B68A5A]">
              {errors.helpNeeded}
            </span>
          ) : null}
        </label>

        <label className="grid gap-2 text-sm font-semibold text-[#2C2C2C] md:col-span-2">
          Additional notes
          <textarea
            name="notes"
            value={formState.notes}
            onChange={updateField}
            rows="4"
            className="mono-field text-sm"
            placeholder="Anything else you want us to know."
          />
        </label>

        <div className="md:col-span-2">
          <button
            type="submit"
            disabled={submitState === "submitting"}
            className="mono-button mono-button-dark w-full disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitState === "submitting"
              ? "Sending Request..."
              : "Submit My Relocation Request"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ContactForm;
