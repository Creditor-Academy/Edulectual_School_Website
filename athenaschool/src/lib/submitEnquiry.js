const DEFAULT_ENQUIRY_URL =
  "https://script.google.com/macros/s/AKfycbyrjTGlz4-LeQHSyaei5LW7bWzs5AMYYk-qxPRh6g9vZV9dO-JdsG4zeJ1nKbhtRWJTYw/exec";

export const ENQUIRY_FORM_SOURCE = "Edulectual Website Enquiry Form";
export const CONTACT_FORM_SOURCE = "Edulectual Website Contact Form";

const DIAL_CODES = {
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

const KNOWN_DIAL_CODES = [...new Set(Object.values(DIAL_CODES))].sort(
  (left, right) => right.length - left.length
);

export function splitParentName(fullName) {
  const parts = String(fullName || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (!parts.length) return { firstName: "", lastName: "" };
  return {
    firstName: parts[0],
    lastName: parts.slice(1).join(" ") || "-",
  };
}

export function splitPhone(rawPhone, country) {
  const compact = String(rawPhone || "").replace(/[^\d+]/g, "");
  for (const code of KNOWN_DIAL_CODES) {
    if (compact.startsWith(code) && compact.length > code.length + 5) {
      return { countryCode: code, phone: compact.slice(code.length) };
    }
  }

  const fallback = DIAL_CODES[country];
  const digits = compact.replace(/\D/g, "");
  if (fallback && digits.length >= 6) {
    return { countryCode: fallback, phone: digits };
  }
  return null;
}

export function enquiryEndpoint() {
  const configured = import.meta.env?.VITE_GOOGLE_SHEETS_ENQUIRY_URL;
  if (typeof configured === "string" && configured.trim()) return configured.trim();
  return DEFAULT_ENQUIRY_URL;
}

/** Parent-facing text. Hide spreadsheet and script errors. */
export function publicEnquiryError(message) {
  const text = String(message || "").trim();
  if (!text || /spreadsheet|script|exception|illegal|undefined|stack/i.test(text)) {
    return "We could not save your enquiry just now.";
  }
  return text;
}

export function enquirySaved(payload, httpOk) {
  if (!httpOk || !payload || typeof payload !== "object") return false;
  return payload.ok === true || payload.success === true;
}

/**
 * POST url-encoded fields and trust only an explicit ok/success flag.
 * A network error or an HTML error page is a failure, not a saved enquiry.
 */
export async function submitEnquiry(fields) {
  const url = enquiryEndpoint();
  if (!url) {
    return {
      ok: false,
      message: "This form is not connected yet. Please email or call us.",
    };
  }

  let response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body: new URLSearchParams(fields).toString(),
    });
  } catch {
    return {
      ok: false,
      message: "We could not reach the admissions form. Please email or call us.",
    };
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (enquirySaved(payload, response.ok)) {
    return { ok: true, message: payload.message || "Enquiry saved." };
  }

  return {
    ok: false,
    message: publicEnquiryError(payload?.message || payload?.error),
  };
}
