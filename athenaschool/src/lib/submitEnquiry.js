import { enquiryResult } from "./enquiryFields";

export const ENQUIRY_SOURCE = "Edulectual Website Enquiry Form";
export const WEBINAR_SOURCE = "Edulectual January Webinar Form";

const DEFAULT_GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyrjTGlz4-LeQHSyaei5LW7bWzs5AMYYk-qxPRh6g9vZV9dO-JdsG4zeJ1nKbhtRWJTYw/exec";

export const GOOGLE_SCRIPT_URL =
  import.meta.env.VITE_GOOGLE_SHEETS_ENQUIRY_URL || DEFAULT_GOOGLE_SCRIPT_URL;

export const WEBINAR_SCRIPT_URL =
  import.meta.env.VITE_GOOGLE_SHEETS_WEBINAR_URL || "";

const SEND_ERROR = "We could not send your enquiry. Please try again, or email admin@lmsathena.com.";

async function postFormToScript(scriptUrl, fields, notConnectedMessage) {
  if (!scriptUrl) {
    throw new Error(notConnectedMessage);
  }

  const body = new URLSearchParams();
  for (const [key, value] of Object.entries(fields)) {
    body.set(key, value == null ? "" : String(value));
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  let response;

  try {
    response = await fetch(scriptUrl, {
      method: "POST",
      body,
      signal: controller.signal,
    });
  } catch {
    throw new Error(SEND_ERROR);
  } finally {
    clearTimeout(timer);
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  const result = enquiryResult(payload, response.ok);
  if (!result.ok) throw new Error(result.message || SEND_ERROR);
  return payload;
}

export async function submitEnquiry(fields) {
  return postFormToScript(
    GOOGLE_SCRIPT_URL,
    fields,
    "This form is not connected yet. Please try again later."
  );
}

export async function submitWebinar(fields, fallbackUrl = "") {
  const targetUrl = WEBINAR_SCRIPT_URL || fallbackUrl;
  return postFormToScript(
    targetUrl,
    fields,
    "Webinar registration is not connected yet. Please try again shortly or email admin@lmsathena.com."
  );
}
