/**
 * Google Apps Script endpoint for src/components/EnquiryForm.jsx.
 * Bind this script to the Google Sheet that should receive enquiries.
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

  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, ENQUIRY_HEADERS.length).setValues([ENQUIRY_HEADERS]);
    sheet.setFrozenRows(1);
  }

  return sheet;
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
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}
