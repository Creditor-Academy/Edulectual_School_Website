import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ENQUIRY_SOURCE, submitEnquiry } from "../lib/submitEnquiry";

function EnquiryForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    countryCode: "+91",
    phone: "",
    email: "",
  });

  const [consent, setConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!consent) {
      setError("Please accept the terms and privacy policy.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      await submitEnquiry({
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        countryCode: formData.countryCode,
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        consent: "Yes",
        source: ENQUIRY_SOURCE,
      });

      setSubmitted(true);

      setFormData({
        firstName: "",
        lastName: "",
        countryCode: "+91",
        phone: "",
        email: "",
      });

      setConsent(false);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "We could not send your enquiry. Please try again, or email admin@lmsathena.com."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyles =
    "box-border block w-full min-w-0 rounded-lg border border-slate-200 bg-white text-[13px] leading-none text-slate-900 placeholder:text-slate-400 focus:border-[#1d4ed8] focus:outline-none focus:ring-2 focus:ring-blue-100";

  const fieldStyle = {
    height: 40,
    padding: "0 12px",
    width: "100%",
    fontSize: 13,
  };

  if (submitted) {
    return (
      <div className="px-1 py-6 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#172554] text-[#ffc928]">
          <CheckCircle2 size={32} strokeWidth={2.25} />
        </div>

        <h3
          className="mt-4 font-extrabold text-[#172554]"
          style={{ fontSize: 22, lineHeight: 1.2 }}
        >
          Enquiry received
        </h3>

        <p
          className="mx-auto mt-2 max-w-[240px] text-slate-600"
          style={{ fontSize: 14, lineHeight: 1.5 }}
        >
          Admissions will call or email you about the next step.
        </p>

        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-5 h-10 rounded-full bg-[#ffc928] px-5 font-extrabold text-[#172554]"
          style={{ fontSize: 13 }}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col">
      <input
        type="hidden"
        name="consent"
        value={consent ? "Yes" : ""}
      />

      <input
        type="hidden"
        name="source"
        value="Edulectual Website Enquiry Form"
      />

      <div className="flex flex-col gap-3">

        {/* Full Name */}
        <fieldset className="min-w-0">
          <legend className="mb-1 text-xs font-bold text-slate-800">
            Full name <span className="text-red-500">*</span>
          </legend>

          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              aria-label="First name"
              name="firstName"
              autoComplete="given-name"
              placeholder="First name"
              value={formData.firstName}
              onChange={handleInputChange}
              className={inputStyles}
              style={fieldStyle}
              required
            />

            <input
              type="text"
              aria-label="Last name"
              name="lastName"
              autoComplete="family-name"
              placeholder="Last name"
              value={formData.lastName}
              onChange={handleInputChange}
              className={inputStyles}
              style={fieldStyle}
              required
            />
          </div>
        </fieldset>

        {/* Phone Number */}
        <div>
          <label
            htmlFor="enquiry-phone"
            className="mb-1 block text-xs font-bold text-slate-800"
          >
            Phone Number <span className="text-red-500">*</span>
          </label>

          {/* Increased country dropdown width */}
          <div className="grid grid-cols-[150px_minmax(0,1fr)] gap-2">

            <select
              name="countryCode"
              value={formData.countryCode}
              onChange={handleInputChange}
              aria-label="Country calling code"
              className="box-border h-10 w-full min-w-0 rounded-xl border border-slate-200 bg-white px-2 text-[13px] font-bold text-slate-800 focus:border-[#1d4ed8] focus:outline-none focus:ring-2 focus:ring-blue-100"
              style={{
                height: 40,
                width: "100%",
                padding: "0 8px",
                fontSize: 13,
              }}
            >
              <option value="+91">India (+91)</option>
              <option value="+971">UAE (+971)</option>
              <option value="+974">Qatar (+974)</option>
              <option value="+968">Oman (+968)</option>
              <option value="+965">Kuwait (+965)</option>
              <option value="+973">Bahrain (+973)</option>
              <option value="+44">UK (+44)</option>
              <option value="+61">Australia (+61)</option>
              <option value="+1">USA / Canada (+1)</option>
              <option value="+65">Singapore (+65)</option>
              <option value="+64">New Zealand (+64)</option>
              <option value="+27">South Africa (+27)</option>
              <option value="+49">Germany (+49)</option>
              <option value="+33">France (+33)</option>
              <option value="+39">Italy (+39)</option>
              <option value="+34">Spain (+34)</option>
              <option value="+81">Japan (+81)</option>
              <option value="+82">South Korea (+82)</option>
              <option value="+60">Malaysia (+60)</option>
              <option value="+62">Indonesia (+62)</option>
              <option value="+63">Philippines (+63)</option>
              <option value="+92">Pakistan (+92)</option>
              <option value="+880">Bangladesh (+880)</option>
              <option value="+977">Nepal (+977)</option>
              <option value="+94">Sri Lanka (+94)</option>
            </select>

            {/* Reduced phone input width */}
            <input
              type="tel"
              id="enquiry-phone"
              name="phone"
              autoComplete="tel-national"
              placeholder="Phone number"
              value={formData.phone}
              onChange={handleInputChange}
              className={inputStyles}
              style={fieldStyle}
              required
            />

          </div>
        </div>

        {/* Email Address */}
        <div>
          <label
            htmlFor="enquiry-email"
            className="mb-1 block text-xs font-bold text-slate-800"
          >
            Email Address <span className="text-red-500">*</span>
          </label>

          <input
            type="email"
            id="enquiry-email"
            name="email"
            autoComplete="email"
            placeholder="Enter your email address"
            value={formData.email}
            onChange={handleInputChange}
            className={inputStyles}
            style={fieldStyle}
            required
          />
        </div>

        {/* Error Message */}
        {error && (
          <p
            className="rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-700"
            role="alert"
          >
            {error}
          </p>
        )}

        {/* Consent Checkbox */}
        <label className="grid grid-cols-[16px_minmax(0,1fr)] items-start gap-2 rounded-lg bg-slate-50 px-2.5 py-2 text-xs leading-4 text-slate-600">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              if (e.target.checked) setError("");
            }}
            className="cursor-pointer accent-[#172554]"
            style={{
              width: 14,
              height: 14,
              minWidth: 14,
              maxWidth: 14,
              padding: 0,
              margin: "1px 0 0",
            }}
          />

          <span className="block">
            I agree to the terms, privacy policy, and data usage policy.
          </span>
        </label>

      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-3 flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#ffc928] text-[13px] font-extrabold text-[#172554] transition hover:bg-[#f5bd16] disabled:cursor-wait disabled:opacity-70"
      >
        {isSubmitting ? "Sending…" : "Enquire now"}

        {!isSubmitting && <ArrowRight size={18} />}
      </button>
    </form>
  );
}

export default EnquiryForm;