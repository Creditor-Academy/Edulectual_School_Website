import { enquiryResult } from "./enquiryFields";

export const ENQUIRY_SOURCE = "Edulectual Website Enquiry Form";

const DEFAULT_GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyrjTGlz4-LeQHSyaei5LW7bWzs5AMYYk-qxPRh6g9vZV9dO-JdsG4zeJ1nKbhtRWJTYw/exec";

export const GOOGLE_SCRIPT_URL =
  import.meta.env.VITE_GOOGLE_SHEETS_ENQUIRY_URL || DEFAULT_GOOGLE_SCRIPT_URL;

const SEND_ERROR = "We could not send your enquiry. Please try again, or email admin@lmsathena.com.";

export async function submitEnquiry(fields) {
  if (!GOOGLE_SCRIPT_URL) {
    throw new Error("This form is not connected yet. Please try again later.");
  }

  const body = new URLSearchParams();
  for (const [key, value] of Object.entries(fields)) {
    body.set(key, value == null ? "" : String(value));
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  let response;

  try {
    response = await fetch(GOOGLE_SCRIPT_URL, {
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
