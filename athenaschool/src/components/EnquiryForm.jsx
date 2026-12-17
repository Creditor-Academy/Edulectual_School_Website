import { useRef, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const GOOGLE_SCRIPT_URL =
  import.meta.env.VITE_GOOGLE_SHEETS_ENQUIRY_URL ||
  "https://script.google.com/macros/s/AKfycbyrjTGlz4-LeQHSyaei5LW7bWzs5AMYYk-qxPRh6g9vZV9dO-JdsG4zeJ1nKbhtRWJTYw/exec";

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
  const awaitingReply = useRef(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    if (!consent) {
      e.preventDefault();
      setError("Please accept the terms and privacy policy.");
      return;
    }

    if (!GOOGLE_SCRIPT_URL) {
      e.preventDefault();
      setError("This form is not connected yet. Please try again later.");
      return;
    }

    setError("");
    setIsSubmitting(true);
    awaitingReply.current = true;
  };

  const handleFrameLoad = () => {
    if (!awaitingReply.current) return;
    awaitingReply.current = false;
    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({
      firstName: "",
      lastName: "",
      countryCode: "+91",
      phone: "",
      email: "",
    });
    setConsent(false);
  };

  const inputStyles =
    "box-border block w-full rounded-lg border border-slate-200 bg-white text-[13px] leading-none text-slate-900 placeholder:text-slate-400 focus:border-[#1d4ed8] focus:outline-none focus:ring-2 focus:ring-blue-100";
  const fieldStyle = { height: 40, padding: "0 12px", width: "100%", fontSize: 13 };

  if (submitted) {
    return (
      <div className="px-1 py-6 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#172554] text-[#ffc928]">
          <CheckCircle2 size={32} strokeWidth={2.25} />
        </div>
        <h3 className="mt-4 font-extrabold text-[#172554]" style={{ fontSize: 22, lineHeight: 1.2 }}>
          Enquiry received
        </h3>
        <p className="mx-auto mt-2 max-w-[240px] text-slate-600" style={{ fontSize: 14, lineHeight: 1.5 }}>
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
    <form
      action={GOOGLE_SCRIPT_URL}
      method="POST"
      target="enquiry-sheets-frame"
      onSubmit={handleSubmit}
      className="flex flex-col"
    >
          <input type="hidden" name="consent" value={consent ? "Yes" : ""} />
          <input type="hidden" name="source" value="Edulectual Website Enquiry Form" />

          <div className="flex flex-col gap-3">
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

          <div>
            <label
              htmlFor="enquiry-phone"
              className="mb-1 block text-xs font-bold text-slate-800"
            >
              Phone Number <span className="text-red-500">*</span>
            </label>

            <div className="grid grid-cols-[84px_minmax(0,1fr)] gap-2">
              <select
                name="countryCode"
                value={formData.countryCode}
                onChange={handleInputChange}
                aria-label="Country calling code"
                className="box-border h-12 rounded-xl border border-slate-200 bg-white px-2 text-sm font-bold text-slate-800 focus:border-[#1d4ed8] focus:outline-none focus:ring-4 focus:ring-blue-100"
                style={{ width: 84, minWidth: 84, maxWidth: 84, height: 40, padding: "0 8px", fontSize: 13 }}
              >
                <option value="+91">+91</option>
                <option value="+1">+1</option>
                <option value="+44">+44</option>
                <option value="+61">+61</option>
              </select>

              <div className="min-w-0">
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
          </div>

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

          {error && (
            <p className="rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-700" role="alert">
              {error}
            </p>
          )}

          <label className="grid grid-cols-[16px_minmax(0,1fr)] items-start gap-2 rounded-lg bg-slate-50 px-2.5 py-2 text-xs leading-4 text-slate-600">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => {
                setConsent(e.target.checked);
                if (e.target.checked) setError("");
              }}
              className="cursor-pointer accent-[#172554]"
              style={{ width: 14, height: 14, minWidth: 14, maxWidth: 14, padding: 0, margin: "1px 0 0" }}
            />
            <span className="block">
              I agree to the terms, privacy policy, and data usage policy.
            </span>
          </label>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-3 flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#ffc928] text-[13px] font-extrabold text-[#172554] transition hover:bg-[#f5bd16] disabled:cursor-wait disabled:opacity-70"
          >
            {isSubmitting ? "Sending…" : "Enquire now"}
            {!isSubmitting && <ArrowRight size={18} />}
          </button>
      <iframe
        name="enquiry-sheets-frame"
        title="Enquiry submission"
        className="hidden"
        onLoad={handleFrameLoad}
      />
    </form>
  );
}

export default EnquiryForm;
