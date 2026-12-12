import { useState } from "react";
import {
  ArrowRight,
  MessageCircle,
} from "lucide-react";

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

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!consent) {
      alert("Please accept the terms and privacy policy.");
      return;
    }

    if (!GOOGLE_SCRIPT_URL) {
      alert("Google Sheets connection is not configured.");
      return;
    }

    setIsSubmitting(true);

    const formPayload = new URLSearchParams();

    formPayload.append("firstName", formData.firstName.trim());
    formPayload.append("lastName", formData.lastName.trim());
    formPayload.append("countryCode", formData.countryCode);
    formPayload.append("phone", formData.phone.trim());
    formPayload.append("email", formData.email.trim());
    formPayload.append("consent", "Yes");
    formPayload.append(
      "source",
      "Edulectual Website Enquiry Form"
    );

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body: formPayload,
      });

      // no-cors produces an opaque response.
      // It cannot confirm whether Google Sheets saved the enquiry.
      alert(
        "Your enquiry has been submitted. Please contact admissions if you do not receive a follow-up."
      );

      setFormData({
        firstName: "",
        lastName: "",
        countryCode: "+91",
        phone: "",
        email: "",
      });

      setConsent(false);

    } catch (error) {
      console.error("Enquiry submission error:", error);

      alert(
        "Unable to submit your enquiry. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyles = `w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-100 transition-colors duration-200`;

  return (
    <div className="mx-auto w-full max-w-[420px]">
      <div className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-[0_12px_35px_rgba(23,37,84,0.09)]">

        <div className="border-b border-slate-100 px-5 pb-4 pt-5 sm:px-6">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
            <MessageCircle size={14} />
            Admissions enquiry
          </div>

          <h3 className="text-xl font-extrabold leading-tight text-[#172554]">
            Your details
          </h3>

          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            We’ll use these details to follow up about your child’s admission.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-6">

          <fieldset>
            <legend className="mb-2 text-sm font-bold text-slate-800">
              Full name <span className="text-red-500">*</span>
            </legend>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                aria-label="First name"
                name="firstName"
                autoComplete="given-name"
                placeholder="First name"
                value={formData.firstName}
                onChange={handleInputChange}
                className={inputStyles}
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
                required
              />
            </div>
          </fieldset>

          <div>
            <label
              htmlFor="enquiry-phone"
              className="mb-2 block text-sm font-bold text-slate-800"
            >
              Phone Number <span className="text-red-500">*</span>
            </label>

            <div className="flex gap-2">
              <select
                name="countryCode"
                value={formData.countryCode}
                onChange={handleInputChange}
                aria-label="Country calling code"
                className="shrink-0 rounded-xl border border-slate-300 bg-white px-2 text-sm font-bold text-slate-800 focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-100"
                style={{ width: 82, flex: "0 0 82px", padding: "0 8px" }}
              >
                <option value="+91">+91</option>
                <option value="+1">+1</option>
                <option value="+44">+44</option>
                <option value="+61">+61</option>
              </select>

              <div className="relative min-w-0 flex-1">
                <input
                  type="tel"
                  id="enquiry-phone"
                  name="phone"
                  autoComplete="tel-national"
                  placeholder="Phone number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={inputStyles}
                  required
                />
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor="enquiry-email"
              className="mb-2 block text-sm font-bold text-slate-800"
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
              required
            />
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <label className="flex flex-col items-start text-xs leading-relaxed text-slate-700">
              <input
                type="checkbox"
                name="consent"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                required
                className="mb-3 h-4 w-4 shrink-0 cursor-pointer accent-blue-600"
                style={{ width: 16, height: 16, padding: 0, flex: "0 0 16px" }}
              />

              <span className="block w-full">
                By submitting this form, I agree to Athena AI School's terms,
                privacy policy and data usage policy.
              </span>
            </label>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#ffc928] px-5 py-3.5 text-sm font-extrabold text-[#172554] shadow-[0_4px_0_#d9a500] transition-colors hover:bg-[#f5bd16] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Submitting..." : "Enquire Now"}
            {!isSubmitting && <ArrowRight size={18} />}
          </button>

          <p className="text-center text-xs leading-relaxed text-slate-500">
            Admissions for the 2027–28 academic year are open.
          </p>

        </form>
      </div>
    </div>
  );
}

export default EnquiryForm;
