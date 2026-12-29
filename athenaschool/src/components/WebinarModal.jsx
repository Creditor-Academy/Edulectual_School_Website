import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, CalendarDays, CheckCircle2, ChevronDown, Clock, Video, X } from "lucide-react";
import { JANUARY_WEBINAR } from "../data/januaryWebinar";
import { isValidEmail } from "../lib/enquiryFields";
import { submitWebinar, WEBINAR_SOURCE } from "../lib/submitEnquiry";
import "./HomeWebinar.css";

const COUNTRY_CODES = [
  "+971",
  "+966",
  "+974",
  "+965",
  "+973",
  "+968",
  "+1",
  "+91",
  "+44",
  "+61",
];

const GRADE_OPTIONS = [
  "Nursery – KG",
  "Grades 1 – 5",
  "Grades 6 – 8",
  "Grades 9 – 10",
  "Grades 11 – 12",
];

const INITIAL_FORM = {
  firstName: "",
  lastName: "",
  countryCode: "+971",
  phone: "",
  email: "",
  region: "",
  grade: "",
};

/** In-modal dropdown so menus never overflow mobile viewports like native OS <select>. */
function ModalSelect({
  id,
  label,
  value,
  placeholder,
  options,
  onChange,
  dropUp = false,
  boldValue = false,
}) {
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (boxRef.current && !boxRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown, true);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown, true);
    };
  }, [open]);

  const active = options.find((opt) => opt.value === value);

  return (
    <div ref={boxRef} className="relative min-w-0">
      <button
        id={id}
        type="button"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`webinar-select-btn ${boldValue ? "font-bold" : ""}`}
      >
        <span className={`truncate ${active ? "text-slate-900" : "text-slate-400"}`}>
          {active ? active.label : placeholder}
        </span>
        <ChevronDown
          size={15}
          className={`shrink-0 text-slate-500 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          className={`webinar-select-menu ${dropUp ? "bottom-full mb-1" : "top-full mt-1"}`}
        >
          {options.map((opt) => (
            <li key={opt.value}>
              <button
                type="button"
                role="option"
                aria-selected={opt.value === value}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`webinar-option-btn ${opt.value === value ? "is-selected" : ""}`}
              >
                {opt.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function WebinarModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [consent, setConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const submittingRef = useRef(false);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === "undefined") return null;

  const handleClose = () => {
    setError("");
    setSubmitted(false);
    onClose();
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submittingRef.current) return;

    const firstName = formData.firstName.trim();
    const lastName = formData.lastName.trim();
    const phoneDigits = formData.phone.trim().replace(/[\s().-]/g, "");
    const email = formData.email.trim();

    if (!firstName || !lastName) {
      setError("Enter both first name and last name.");
      return;
    }
    if (!/^\d{6,14}$/.test(phoneDigits)) {
      setError("Enter a valid phone number (6–14 digits).");
      return;
    }
    if (!isValidEmail(email)) {
      setError("Enter a valid email address.");
      return;
    }
    if (!consent) {
      setError("Please agree to receive webinar joining details.");
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setError("");

    try {
      await submitWebinar(
        {
          firstName,
          lastName,
          countryCode: formData.countryCode,
          phone: phoneDigits,
          email,
          region: formData.region,
          grade: formData.grade,
          consent: "Yes",
          source: WEBINAR_SOURCE,
          webinar: `${JANUARY_WEBINAR.title} (${JANUARY_WEBINAR.dateLabel})`,
        },
        JANUARY_WEBINAR.scriptUrl
      );

      setSubmitted(true);
      setFormData(INITIAL_FORM);
      setConsent(false);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "We could not save your registration. Please try again, or email admin@lmsathena.com."
      );
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const countryOptions = COUNTRY_CODES.map((code) => ({ value: code, label: code }));
  const regionOptions = [
    { value: "", label: "Select region" },
    ...JANUARY_WEBINAR.times.map(({ cities, time }) => {
      const label = `${cities} (${time})`;
      return { value: label, label };
    }),
    { value: "Other", label: "Other" },
  ];
  const gradeOptions = [
    { value: "", label: "Select grade" },
    ...GRADE_OPTIONS.map((g) => ({ value: g, label: g })),
  ];

  return createPortal(
    <div
      className="webinar-modal fixed inset-0 z-[120] flex items-center justify-center bg-[#14204B]/60 p-3 sm:p-4 backdrop-blur-[2px]"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="webinar-modal-title"
    >
      <div
        className="relative max-h-[92dvh] w-full max-w-[460px] overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="relative border-b border-slate-100 bg-gradient-to-br from-[#eef3ff] via-[#f8f1ff] to-[#fff5e6] px-5 py-4 sm:px-6 sm:py-5">
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close webinar registration modal"
            className="webinar-close-btn absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full shadow-sm"
          >
            <X size={18} />
          </button>

          <span className="inline-block rounded-full bg-[#dff5f0] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-teal-800">
            Free parent webinar
          </span>

          <h2 id="webinar-modal-title" className="pr-10 font-extrabold text-[#172554]">
            {JANUARY_WEBINAR.title}
          </h2>

          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays size={14} className="text-teal-600" aria-hidden="true" />
              {JANUARY_WEBINAR.dateLabel}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={14} className="text-teal-600" aria-hidden="true" />
              One hour
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Video size={14} className="text-teal-600" aria-hidden="true" />
              Live online
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6">
          {submitted ? (
            <div role="status" className="py-5 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#dff5f0] text-teal-700">
                <CheckCircle2 size={34} />
              </div>

              <h3 className="font-extrabold text-[#172554]">
                Seat reserved!
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-center text-sm leading-6 text-slate-600">
                Thank you for registering for <strong>{JANUARY_WEBINAR.dateLabel}</strong>. We
                will email your joining link before the session starts.
              </p>

              <button
                type="button"
                onClick={handleClose}
                className="webinar-cta-btn mt-6 inline-flex cursor-pointer items-center justify-center rounded-full px-7 py-3 text-sm font-extrabold"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="webinar-form">
              <div className="webinar-row-names">
                <div>
                  <label
                    htmlFor="webinar-first-name"
                    className="mb-1 block text-xs font-bold text-[#172554]"
                  >
                    First name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="webinar-first-name"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    placeholder="First name"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="webinar-input"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="webinar-last-name"
                    className="mb-1 block text-xs font-bold text-[#172554]"
                  >
                    Last name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="webinar-last-name"
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    placeholder="Last name"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="webinar-input"
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="webinar-email"
                  className="mb-1 block text-xs font-bold text-[#172554]"
                >
                  Email address <span className="text-red-500">*</span>
                </label>
                <input
                  id="webinar-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="parent@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="webinar-input"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="webinar-phone"
                  className="mb-1 block text-xs font-bold text-[#172554]"
                >
                  Phone / WhatsApp number <span className="text-red-500">*</span>
                </label>
                <div className="webinar-phone-row">
                  <ModalSelect
                    id="webinar-country-code"
                    label="Country calling code"
                    value={formData.countryCode}
                    placeholder="+971"
                    options={countryOptions}
                    onChange={(val) => setFormData((prev) => ({ ...prev, countryCode: val }))}
                    boldValue
                  />

                  <input
                    id="webinar-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel-national"
                    placeholder="Phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    className="webinar-input"
                    required
                  />
                </div>
              </div>

              <div className="webinar-row-2">
                <div>
                  <label
                    htmlFor="webinar-region"
                    className="mb-1 block text-xs font-bold text-[#172554]"
                  >
                    Your time zone
                  </label>
                  <ModalSelect
                    id="webinar-region"
                    label="Your time zone"
                    value={formData.region}
                    placeholder="Select region"
                    options={regionOptions}
                    onChange={(val) => setFormData((prev) => ({ ...prev, region: val }))}
                    dropUp
                  />
                </div>

                <div>
                  <label
                    htmlFor="webinar-grade"
                    className="mb-1 block text-xs font-bold text-[#172554]"
                  >
                    Child&apos;s grade
                  </label>
                  <ModalSelect
                    id="webinar-grade"
                    label="Child's grade"
                    value={formData.grade}
                    placeholder="Select grade"
                    options={gradeOptions}
                    onChange={(val) => setFormData((prev) => ({ ...prev, grade: val }))}
                    dropUp
                  />
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700"
                >
                  {error}
                </p>
              )}

              <label className="flex cursor-pointer items-start gap-2.5 rounded-xl bg-slate-50 px-3 py-2.5 text-xs leading-5 text-slate-600">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(event) => {
                    setConsent(event.target.checked);
                    if (event.target.checked) setError("");
                  }}
                  className="webinar-checkbox cursor-pointer"
                />
                <span>
                  I agree to receive the webinar link and school updates. See our{" "}
                  <a href="/privacy" className="font-semibold text-blue-700 underline">
                    privacy policy
                  </a>
                  .
                </span>
              </label>

              <button
                type="submit"
                disabled={isSubmitting}
                className="webinar-cta-btn flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-extrabold disabled:cursor-wait disabled:opacity-70"
              >
                {isSubmitting ? "Reserving seat…" : "Save my free seat"}
                {!isSubmitting && <ArrowRight size={16} aria-hidden="true" />}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

export default WebinarModal;
