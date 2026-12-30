/**
 * Google Apps Script endpoint for the January Webinar registration modal.
 *
 * Setup / Update steps:
 * 1. Open your Google Sheet -> Extensions -> Apps Script and paste this file.
 * 2. Run `authorizePermissions` once from the Apps Script editor so Google grants
 *    Spreadsheet + MailApp (confirmation email) permissions.
 * 3. Deploy -> Manage deployments -> Edit (pencil) -> Version: "New version" -> Deploy.
 *    (Important: choosing "New version" is required for live updates to take effect.)
 */

const WEBINAR_SHEET_NAME = "Webinar Registrations";
const WEBINAR_FORM_SOURCE = "Edulectual January Webinar Form";
const WEBINAR_REPLY_EMAIL = "admin@lmsathena.com";

const WEBINAR_HEADERS = [
  "Timestamp",
  "First Name",
  "Last Name",
  "Country Code",
  "Phone",
  "Email",
  "Region / Time Zone",
  "Child's Grade",
  "Consent",
  "Source",
  "Webinar",
  "Link sent",
  "Paid",
  "Sales Status",
  "Assigned To",
  "Notes",
  "Confirmation Email",
];

const SALES_DROPDOWNS = {
  12: ["Yes", "No"], // Link sent (col L)
  13: ["Yes", "No"], // Paid (col M)
  14: ["New", "Contacted", "Interested", "Trial Booked", "Enrolled", "Not Interested"], // Sales Status (col N)
};
const CONFIRMATION_EMAIL_COL = 17; // col Q

/** Run once inside Apps Script editor to approve Sheet + Email permissions. */
function authorizePermissions() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (ss) getWebinarSheet(ss);
  Logger.log("Remaining daily MailApp quota: " + MailApp.getRemainingDailyQuota());
}

/** Receives URL-encoded or JSON form fields, appends one row first, then emails confirmation. */
function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    lock.waitLock(10000);

    const params = extractParams(e);
    const registration = {
      firstName: cleanText(params.firstName),
      lastName: cleanText(params.lastName),
      countryCode: cleanText(params.countryCode),
      phone: cleanText(params.phone),
      email: cleanText(params.email).toLowerCase(),
      region: cleanText(params.region),
      grade: cleanText(params.grade),
      consent: cleanText(params.consent),
      source: cleanText(params.source),
      webinar: cleanText(params.webinar),
    };

    if (
      !registration.firstName ||
      !registration.lastName ||
      !registration.countryCode ||
      !registration.phone ||
      !registration.email ||
      registration.consent.toLowerCase() !== "yes" ||
      registration.source !== WEBINAR_FORM_SOURCE
    ) {
      return jsonResponse({ ok: false, message: "Missing or invalid required fields." });
    }

    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    if (!spreadsheet) {
      throw new Error("Bind this Apps Script project to the destination spreadsheet.");
    }

    const sheet = getWebinarSheet(spreadsheet);

    // Save registration row first so Sheet persistence never depends on email delivery.
    sheet.appendRow([
      new Date(),
      safeCell(registration.firstName),
      safeCell(registration.lastName),
      safeCell(registration.countryCode),
      safeCell(registration.phone),
      safeCell(registration.email),
      safeCell(registration.region),
      safeCell(registration.grade),
      "Yes",
      WEBINAR_FORM_SOURCE,
      safeCell(registration.webinar),
      "", // Link sent
      "", // Paid
      "New", // Sales Status
      "", // Assigned To
      "", // Notes
      "Pending", // Confirmation Email
    ]);

    const rowNumber = sheet.getLastRow();
    applyRowDropdowns(sheet, rowNumber);

    const emailStatus = sendConfirmationEmail(registration);
    sheet.getRange(rowNumber, CONFIRMATION_EMAIL_COL).setValue(emailStatus);

    return jsonResponse({ ok: true, message: "Registration saved." });
  } catch (error) {
    console.error(error);
    return jsonResponse({ ok: false, message: "Unable to save registration." });
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

function extractParams(e) {
  if (e && e.parameter && Object.keys(e.parameter).length > 0) {
    return e.parameter;
  }
  if (e && e.postData && e.postData.contents) {
    try {
      const parsed = JSON.parse(e.postData.contents);
      if (parsed && typeof parsed === "object") return parsed;
    } catch (parseErr) {
      // Ignore malformed JSON and fall back to empty params.
    }
  }
  return {};
}

function sendConfirmationEmail(registration) {
  try {
    const subject =
      "Seat Reserved: Free Parent Webinar (Sunday 31 January 2027) | Edulectual K12 Online School";

    const regionLine = registration.region
      ? "Selected time zone: " + registration.region + "\n"
      : "";

    const textBody =
      "Hi " + registration.firstName + ",\n\n" +
      "Your free seat is confirmed for our parent webinar:\n" +
      "\"Is AI doing your child's homework? What every parent should know in 2027\"\n\n" +
      "Date: Sunday, 31 January 2027\n" +
      "Duration: One hour (Live online + Q&A)\n" +
      regionLine +
      "\nStart times by region:\n" +
      "- Dubai, Muscat: 6:30 PM\n" +
      "- Riyadh, Kuwait, Doha, Manama: 5:30 PM\n" +
      "- New York, Toronto: 9:30 AM\n" +
      "- Los Angeles: 6:30 AM\n" +
      "- Vancouver: 6:30 AM\n\n" +
      "We will email your live joining link before the session starts.\n\n" +
      "Need help? Reply to this email (" + WEBINAR_REPLY_EMAIL + ") or message us on WhatsApp: +91 98117 73207.\n\n" +
      "Warm regards,\n" +
      "Edulectual K12 Online School";

    const regionalTimes = [
      ["Dubai, Muscat", "6:30 PM"],
      ["Riyadh, Kuwait, Doha, Manama", "5:30 PM"],
      ["New York, Toronto", "9:30 AM"],
      ["Los Angeles", "6:30 AM"],
      ["Vancouver", "6:30 AM"],
    ];

    const timeRowsHtml = regionalTimes
      .map(function (entry, index) {
        const borderTop = index === 0 ? "" : "border-top:1px solid #e2e8f0;";
        return (
          "<tr>" +
          "<td style=\"padding:9px 14px;font-size:13px;color:#334155;" + borderTop + "\">" +
          escapeHtml(entry[0]) +
          "</td>" +
          "<td align=\"right\" style=\"padding:9px 14px;" + borderTop + "\">" +
          "<span style=\"display:inline-block;background:#eef3ff;color:#172554;font-size:12px;font-weight:700;padding:3px 10px;border-radius:999px;\">" +
          escapeHtml(entry[1]) +
          "</span>" +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    const selectedRegionRow = registration.region
      ? "<tr>" +
        "<td style=\"padding:6px 0;font-size:13px;color:#64748b;width:120px;vertical-align:top;\">Your Time Zone</td>" +
        "<td style=\"padding:6px 0;font-size:13px;color:#0f172a;font-weight:600;\">" +
        escapeHtml(registration.region) +
        "</td>" +
        "</tr>"
      : "";

    const htmlBody =
      "<div style=\"margin:0;padding:28px 16px;background-color:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;\">" +
      "<table role=\"presentation\" width=\"100%\" cellspacing=\"0\" cellpadding=\"0\" style=\"max-width:580px;margin:0 auto;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:16px;overflow:hidden;\">" +
      "<tr>" +
      "<td style=\"background-color:#172554;padding:26px 28px;\">" +
      "<span style=\"display:inline-block;background-color:#dff5f0;color:#0f766e;font-size:11px;font-weight:700;letter-spacing:0.08em;padding:5px 12px;border-radius:999px;text-transform:uppercase;\">Free Parent Webinar &bull; Seat Reserved</span>" +
      "<h1 style=\"margin:14px 0 4px;font-size:22px;line-height:1.3;font-weight:800;color:#ffffff;\">Is AI doing your child&#39;s homework?</h1>" +
      "<p style=\"margin:0;font-size:14px;font-weight:700;color:#fbbf24;\">What every parent should know in 2027</p>" +
      "</td>" +
      "</tr>" +
      "<tr>" +
      "<td style=\"padding:26px 28px 22px;\">" +
      "<p style=\"margin:0 0 10px;font-size:15px;font-weight:600;color:#0f172a;\">Hi " + escapeHtml(registration.firstName) + ",</p>" +
      "<p style=\"margin:0 0 18px;font-size:14px;line-height:1.6;color:#334155;\">Your seat is confirmed! We will send your private live joining link right to this inbox before the webinar begins.</p>" +
      "<table role=\"presentation\" width=\"100%\" cellspacing=\"0\" cellpadding=\"0\" style=\"background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:12px 16px;margin-bottom:20px;\">" +
      "<tr>" +
      "<td style=\"padding:6px 0;font-size:13px;color:#64748b;width:120px;vertical-align:top;\">Date</td>" +
      "<td style=\"padding:6px 0;font-size:13px;color:#0f172a;font-weight:600;\">Sunday, 31 January 2027</td>" +
      "</tr>" +
      "<tr>" +
      "<td style=\"padding:6px 0;font-size:13px;color:#64748b;width:120px;vertical-align:top;\">Format</td>" +
      "<td style=\"padding:6px 0;font-size:13px;color:#0f172a;font-weight:600;\">One hour &bull; Live online + Q&amp;A</td>" +
      "</tr>" +
      selectedRegionRow +
      "</table>" +
      "<p style=\"margin:0 0 10px;font-size:13px;font-weight:700;letter-spacing:0.03em;text-transform:uppercase;color:#172554;\">Start Times by Region</p>" +
      "<table role=\"presentation\" width=\"100%\" cellspacing=\"0\" cellpadding=\"0\" style=\"border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;\">" +
      timeRowsHtml +
      "</table>" +
      "</td>" +
      "</tr>" +
      "<tr>" +
      "<td style=\"background-color:#f8fafc;border-top:1px solid #e2e8f0;padding:20px 28px;\">" +
      "<p style=\"margin:0 0 12px;font-size:13px;font-weight:700;color:#172554;\">Have a question before the session?</p>" +
      "<table role=\"presentation\" cellspacing=\"0\" cellpadding=\"0\" style=\"margin-bottom:16px;\">" +
      "<tr>" +
      "<td style=\"padding-right:10px;\">" +
      "<a href=\"mailto:" + WEBINAR_REPLY_EMAIL + "\" style=\"display:inline-block;background-color:#172554;color:#ffffff;font-size:12px;font-weight:700;text-decoration:none;padding:9px 16px;border-radius:999px;\">Email Admissions</a>" +
      "</td>" +
      "<td>" +
      "<a href=\"https://wa.me/919811773207\" style=\"display:inline-block;background-color:#dff5f0;color:#0f766e;font-size:12px;font-weight:700;text-decoration:none;padding:9px 16px;border-radius:999px;\">WhatsApp Support</a>" +
      "</td>" +
      "</tr>" +
      "</table>" +
      "<p style=\"margin:0;font-size:12px;line-height:1.6;color:#64748b;\">Just reply to this email anytime &mdash; our team is happy to help.<br>" +
      "<strong style=\"color:#172554;\">Edulectual K12 Online School</strong></p>" +
      "</td>" +
      "</tr>" +
      "</table>" +
      "</div>";

    MailApp.sendEmail({
      to: registration.email,
      subject: subject,
      body: textBody,
      htmlBody: htmlBody,
      name: "Edulectual K12 Online School",
      replyTo: WEBINAR_REPLY_EMAIL,
    });

    return "Sent";
  } catch (mailError) {
    console.error("Confirmation email failed:", mailError);
    return "Failed";
  }
}

function getWebinarSheet(spreadsheet) {
  let sheet = spreadsheet.getSheetByName(WEBINAR_SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(WEBINAR_SHEET_NAME);
  ensureHeaders(sheet);
  return sheet;
}

function ensureHeaders(sheet) {
  const width = WEBINAR_HEADERS.length;
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, width).setValues([WEBINAR_HEADERS]);
    sheet.setFrozenRows(1);
    return;
  }

  const current = sheet.getRange(1, 1, 1, width).getValues()[0];
  let changed = false;
  const next = WEBINAR_HEADERS.map((header, index) => {
    if (current[index]) return current[index];
    changed = true;
    return header;
  });
  if (changed) sheet.getRange(1, 1, 1, width).setValues([next]);
}

function applyRowDropdowns(sheet, rowNumber) {
  Object.keys(SALES_DROPDOWNS).forEach(function (colKey) {
    const col = Number(colKey);
    const rule = SpreadsheetApp.newDataValidation()
      .requireValueInList(SALES_DROPDOWNS[col], true)
      .setAllowInvalid(true)
      .build();
    sheet.getRange(rowNumber, col).setDataValidation(rule);
  });
}

function cleanText(value) {
  return String(value == null ? "" : value).trim().slice(0, 500);
}

function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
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
      status: saved ? "success" : "error",
      message: payload.message || "",
    })
  ).setMimeType(ContentService.MimeType.JSON);
}
