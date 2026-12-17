const CALLING_CODES = ["971", "974", "968", "965", "973", "91", "61", "44", "1"];

const COUNTRY_CALLING_CODES = {
  India: "+91",
  UAE: "+971",
  Qatar: "+974",
  Oman: "+968",
  Kuwait: "+965",
  Bahrain: "+973",
  UK: "+44",
  Australia: "+61",
  US: "+1",
  Canada: "+1",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function splitParentName(fullName) {
  const parts = String(fullName || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (parts.length === 0) return { firstName: "", lastName: "" };
  if (parts.length === 1) return { firstName: parts[0], lastName: "N/A" };
  return { firstName: parts[0], lastName: parts.slice(1).join(" ") };
}

export function splitPhone(raw, country) {
  const compact = String(raw || "").trim().replace(/[\s().-]/g, "");
  if (!compact) return null;

  const preferred = COUNTRY_CALLING_CODES[country] || "";
  const preferredDigits = preferred.startsWith("+") ? preferred.slice(1) : "";

  if (compact.startsWith("+")) {
    const digits = compact.slice(1);
    if (preferredDigits && digits.startsWith(preferredDigits)) {
      const national = digits.slice(preferredDigits.length);
      if (/^\d{6,14}$/.test(national)) {
        return { countryCode: preferred, phone: national };
      }
    }

    const codes = [...CALLING_CODES].sort((left, right) => right.length - left.length);
    for (const code of codes) {
      if (!digits.startsWith(code)) continue;
      const national = digits.slice(code.length);
      if (/^\d{6,14}$/.test(national)) {
        return { countryCode: `+${code}`, phone: national };
      }
    }
    return null;
  }

  if (preferred && /^\d{6,14}$/.test(compact)) {
    return { countryCode: preferred, phone: compact };
  }

  return null;
}

export function isValidEmail(value) {
  return EMAIL_PATTERN.test(String(value || "").trim());
}

const FIELD_ERROR_PATTERN = /missing|invalid required|required field|consent/i;

export function enquiryResult(payload, httpOk) {
  const saved = Boolean(payload && (payload.ok === true || payload.success === true));
  if (httpOk && saved) return { ok: true, message: "" };

  const message = payload && typeof payload.message === "string" ? payload.message.trim() : "";
  if (FIELD_ERROR_PATTERN.test(message)) return { ok: false, message };

  return {
    ok: false,
    message: "We could not send your enquiry. Please try again, or email admin@lmsathena.com.",
  };
}
