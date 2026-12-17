/**
 * Google Apps Script endpoint for the website enquiry and contact forms.
 *
 * Deploy as a web app (execute as you, anyone can access) and bind it to the
 * destination spreadsheet, or set Script Property SPREADSHEET_ID to that
 * spreadsheet's id. Then put the /exec URL in VITE_GOOGLE_SHEETS_ENQUIRY_URL
 * if it differs from the URL already in src/lib/submitEnquiry.js.
 *
 * The deployed app must return JSON. The site treats a submission as saved
 * only when the body has ok:true or success:true.
 */

const ENQUIRY_SHEET_NAME = "Enquiries";
const ENQUIRY_FORM_SOURCE = "Edulectual Website Enquiry Form";
const CONTACT_FORM_SOURCE = "Edulectual Website Contact Form";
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
      message: cleanText(params.message, 2000),
    };

    const allowedSource =
      enquiry.source === ENQUIRY_FORM_SOURCE ||
      enquiry.source === CONTACT_FORM_SOURCE;

    if (
      !enquiry.firstName ||
      !enquiry.lastName ||
      !enquiry.countryCode ||
      !enquiry.phone ||
      !enquiry.email ||
      enquiry.consent.toLowerCase() !== "yes" ||
      !allowedSource
    ) {
      return jsonResponse({
        ok: false,
        success: false,
        message: "Missing or invalid required fields.",
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) {
      return jsonResponse({
        ok: false,
        success: false,
        message: "Enter a valid email address.",
      });
    }

    if (!/\d{6,}/.test(enquiry.phone)) {
      return jsonResponse({
        ok: false,
        success: false,
        message: "Enter a valid phone number.",
      });
    }

    const spreadsheet = openDestinationSpreadsheet();
    const sheet = getEnquirySheet(spreadsheet);
    appendEnquiry(sheet, {
      Timestamp: new Date(),
      "First Name": safeCell(enquiry.firstName),
      "Last Name": safeCell(enquiry.lastName),
      "Country Code": safeCell(enquiry.countryCode),
      Phone: safeCell(enquiry.phone),
      Email: safeCell(enquiry.email),
      Consent: "Yes",
      Source: enquiry.source,
      Country: safeCell(enquiry.country),
      Grade: safeCell(enquiry.grade),
      Pathway: safeCell(enquiry.pathway),
      Message: safeCell(enquiry.message),
    });

    return jsonResponse({ ok: true, success: true, message: "Enquiry saved." });
  } catch (error) {
    console.error(error);
    return jsonResponse({
      ok: false,
      success: false,
      message: "Unable to save enquiry.",
    });
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

function openDestinationSpreadsheet() {
  const id = PropertiesService.getScriptProperties().getProperty("SPREADSHEET_ID");
  if (id && id.trim() && id.trim() !== "YOUR_GOOGLE_SHEET_ID") {
    return SpreadsheetApp.openById(id.trim());
  }

  const active = SpreadsheetApp.getActiveSpreadsheet();
  if (active) return active;

  throw new Error("Bind this script to the destination spreadsheet or set SPREADSHEET_ID.");
}

function getEnquirySheet(spreadsheet) {
  let sheet = spreadsheet.getSheetByName(ENQUIRY_SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(ENQUIRY_SHEET_NAME);
  ensureHeaders(sheet);
  return sheet;
}

function ensureHeaders(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, ENQUIRY_HEADERS.length).setValues([ENQUIRY_HEADERS]);
    sheet.setFrozenRows(1);
    return;
  }

  const width = Math.max(sheet.getLastColumn(), 1);
  const current = sheet
    .getRange(1, 1, 1, width)
    .getValues()[0]
    .map((value) => String(value || "").trim());
  const missing = ENQUIRY_HEADERS.filter((header) => header && !current.includes(header));
  if (missing.length) {
    sheet.getRange(1, current.length + 1, 1, missing.length).setValues([missing]);
  }
}

function appendEnquiry(sheet, valuesByHeader) {
  const width = Math.max(sheet.getLastColumn(), 1);
  const headers = sheet
    .getRange(1, 1, 1, width)
    .getValues()[0]
    .map((value) => String(value || "").trim());
  sheet.appendRow(headers.map((header) => valuesByHeader[header] ?? ""));
}

function cleanText(value, limit) {
  return String(value == null ? "" : value)
    .trim()
    .slice(0, limit || 500);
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
