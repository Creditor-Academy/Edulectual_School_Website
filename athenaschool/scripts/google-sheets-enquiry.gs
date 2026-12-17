/**
 * Google Apps Script endpoint for the enquiry tab and the contact page form.
 * Bind this script to the Google Sheet that should receive enquiries, then redeploy
 * the web app. Both forms post the same source value. Country, grade, pathway and
 * message are optional and are stored when the contact form sends them.
 */

const ENQUIRY_SHEET_NAME = "Enquiries";
const ENQUIRY_FORM_SOURCE = "Edulectual Website Enquiry Form";
const ENQUIRY_HEADERS = [
  "Timestamp",
  "First Name",
  "Last Name",
  "Country Code",
  "Phone",
  "Email",
  "Consent",
  "Source",
  "Country",
  "Grade",
  "Pathway",
  "Message",
];

/** Receives URL-encoded form fields and appends one row to the Enquiries tab. */
function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    lock.waitLock(10000);

    const params = (e && e.parameter) || {};
    const enquiry = {
      firstName: cleanText(params.firstName),
      lastName: cleanText(params.lastName),
      countryCode: cleanText(params.countryCode),
      phone: cleanText(params.phone),
      email: cleanText(params.email).toLowerCase(),
      consent: cleanText(params.consent),
      source: cleanText(params.source),
      country: cleanText(params.country),
      grade: cleanText(params.grade),
      pathway: cleanText(params.pathway),
      message: cleanText(params.message),
    };

    if (
      !enquiry.firstName ||
      !enquiry.lastName ||
      !enquiry.countryCode ||
      !enquiry.phone ||
      !enquiry.email ||
      enquiry.consent.toLowerCase() !== "yes" ||
      enquiry.source !== ENQUIRY_FORM_SOURCE
    ) {
      return jsonResponse({ ok: false, message: "Missing or invalid required fields." });
    }

    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    if (!spreadsheet) {
      throw new Error("Bind this Apps Script project to the destination spreadsheet.");
    }

    const sheet = getEnquirySheet(spreadsheet);
    sheet.appendRow([
      new Date(),
      safeCell(enquiry.firstName),
      safeCell(enquiry.lastName),
      safeCell(enquiry.countryCode),
      safeCell(enquiry.phone),
      safeCell(enquiry.email),
      "Yes",
      ENQUIRY_FORM_SOURCE,
      safeCell(enquiry.country),
      safeCell(enquiry.grade),
      safeCell(enquiry.pathway),
      safeCell(enquiry.message),
    ]);

    return jsonResponse({ ok: true, message: "Enquiry saved." });
  } catch (error) {
    console.error(error);
    return jsonResponse({ ok: false, message: "Unable to save enquiry." });
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

function getEnquirySheet(spreadsheet) {
  let sheet = spreadsheet.getSheetByName(ENQUIRY_SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(ENQUIRY_SHEET_NAME);
  ensureHeaders(sheet);
  return sheet;
}

function ensureHeaders(sheet) {
  const width = ENQUIRY_HEADERS.length;
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, width).setValues([ENQUIRY_HEADERS]);
    sheet.setFrozenRows(1);
    return;
  }

  const current = sheet.getRange(1, 1, 1, width).getValues()[0];
  let changed = false;
  const next = ENQUIRY_HEADERS.map((header, index) => {
    if (current[index]) return current[index];
    changed = true;
    return header;
  });
  if (changed) sheet.getRange(1, 1, 1, width).setValues([next]);
}

function cleanText(value) {
  return String(value == null ? "" : value).trim().slice(0, 500);
}

/** Keep user-provided values as text so Sheets does not evaluate formulas. */
function safeCell(value) {
  const text = String(value == null ? "" : value);
  return /^[=+@\-]/.test(text) ? `'${text}` : text;
}

function jsonResponse(payload) {
  const saved = payload.ok === true;
  return ContentService.createTextOutput(
    JSON.stringify({
      ok: saved,
      success: saved,
      message: payload.message || "",
    })
  ).setMimeType(ContentService.MimeType.JSON);
}
