/**
 * TORO Pharma serial verification, running inside a private Google Sheet.
 *
 * Sheet "Serials" (row 1 = headers):
 *   A Serial | B Checked (0/1) | C First check | D Check count | E Last check
 * Sheet "Log" is created automatically: one row per check.
 *
 * The website calls:  <web app URL>?serial=H58VR6
 * and gets back JSON: { status: "success" | "duplicated" | "fake" | "invalid" | "busy", message_en, scanned_at, checks }
 * Only the result for that one serial is returned; the list itself is never exposed.
 */

const SERIALS_SHEET = "Serials";
const LOG_SHEET = "Log";
const MAX_CHECKS_PER_MINUTE = 120; // protects against someone trying random codes in bulk

function doGet(e) {
  const raw = (e && e.parameter && e.parameter.serial) || "";
  const serial = String(raw).toUpperCase().replace(/[^A-Z0-9]/g, "");
  let result;
  try {
    result = check_(serial);
  } catch (err) {
    result = { status: "error", message_en: "Verification is temporarily unavailable." };
  }
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}

/* ---------- contact form ---------- */

const MESSAGES_SHEET = "Messages";
// Put an email address here to get each new message by email too (Google asks for permission once). Leave "" to only use the sheet.
const NOTIFY_EMAIL = "";
const MAX_MESSAGES_PER_HOUR = 30;

function doPost(e) {
  let result;
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    result = body.action === "contact" ? saveMessage_(body) : { status: "invalid" };
  } catch (err) {
    result = { status: "error" };
  }
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}

function saveMessage_(body) {
  const clean = (v, max) => String(v || "").replace(/^[=+\-@]+/, "").trim().slice(0, max); // strip formula starters
  const name = clean(body.name, 100);
  const reply = clean(body.reply, 120);
  const subject = clean(body.subject, 150);
  const message = clean(body.message, 3000);
  if (body.website) return { status: "sent" }; // bot filled the hidden field: pretend success, store nothing
  if (!name || !reply || !message) return { status: "invalid" };

  const cache = CacheService.getScriptCache();
  const key = "msg" + Math.floor(Date.now() / 3600000);
  const n = Number(cache.get(key) || 0) + 1;
  cache.put(key, String(n), 7200);
  if (n > MAX_MESSAGES_PER_HOUR) return { status: "busy" };

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(MESSAGES_SHEET);
  if (!sheet) {
    sheet = ss.insertSheet(MESSAGES_SHEET);
    sheet.appendRow(["Time", "Name", "Reply to", "Subject", "Message", "Handled"]);
    sheet.setFrozenRows(1);
  }
  const stamp = Utilities.formatDate(new Date(), ss.getSpreadsheetTimeZone(), "yyyy-MM-dd HH:mm");
  sheet.appendRow([stamp, name, reply, subject, message, ""]);

  if (NOTIFY_EMAIL) {
    MailApp.sendEmail(NOTIFY_EMAIL, `TORO website: ${subject || "new message"}`, `${name} (${reply})\n\n${message}`);
  }
  return { status: "sent" };
}

/* ---------- serial check ---------- */

function check_(serial) {
  if (serial.length !== 6) {
    return { status: "invalid", message_en: "The verification code must be exactly 6 characters." };
  }
  if (throttled_()) {
    return { status: "busy", message_en: "Too many checks right now. Please try again in a minute." };
  }

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(SERIALS_SHEET);
  const tz = ss.getSpreadsheetTimeZone();
  const stamp = Utilities.formatDate(new Date(), tz, "yyyy-MM-dd HH:mm");

  const cell = sheet
    .getRange(2, 1, Math.max(sheet.getLastRow() - 1, 1), 1)
    .createTextFinder(serial)
    .matchEntireCell(true)
    .matchCase(true)
    .findNext();

  let result;
  if (!cell) {
    result = {
      status: "fake",
      message_en: "This code was not found and is not issued by TORO Pharma. Please contact us before using the product."
    };
  } else {
    // Lock so two people checking the same code at the same moment can't both get "first check".
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const range = sheet.getRange(cell.getRow(), 2, 1, 4);
      const [checked, first, count] = range.getValues()[0];
      if (Number(checked) === 1) {
        const firstText = first instanceof Date ? Utilities.formatDate(first, tz, "yyyy-MM-dd HH:mm") : String(first);
        const checks = Number(count || 1) + 1;
        range.setValues([[1, first, checks, stamp]]);
        result = {
          status: "duplicated",
          message_en: `This is a genuine TORO serial, but it was already checked on ${firstText}. If this is a new sealed box, contact us.`,
          scanned_at: firstText,
          checks
        };
      } else {
        range.setValues([[1, stamp, 1, stamp]]);
        result = {
          status: "success",
          message_en: "Genuine TORO product. This is the first time this code has been checked.",
          scanned_at: stamp,
          checks: 1
        };
      }
    } finally {
      lock.releaseLock();
    }
  }

  log_(ss, stamp, serial, result.status);
  return result;
}

function throttled_() {
  const cache = CacheService.getScriptCache();
  const key = "m" + Math.floor(Date.now() / 60000);
  const n = Number(cache.get(key) || 0) + 1;
  cache.put(key, String(n), 120);
  return n > MAX_CHECKS_PER_MINUTE;
}

function log_(ss, stamp, serial, status) {
  let log = ss.getSheetByName(LOG_SHEET);
  if (!log) {
    log = ss.insertSheet(LOG_SHEET);
    log.appendRow(["Time", "Serial", "Result"]);
    log.setFrozenRows(1);
  }
  log.appendRow([stamp, serial, status]);
}

/**
 * Run this once from the Apps Script editor (select "checkSetup", press Run)
 * after importing the serials. It reports problems in the execution log.
 */
function checkSetup() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SERIALS_SHEET);
  if (!sheet) throw new Error(`No sheet named "${SERIALS_SHEET}". Rename the tab with the serials to ${SERIALS_SHEET}.`);
  const rows = sheet.getLastRow() - 1;
  Logger.log(`Tab "${SERIALS_SHEET}" found, ${rows} rows under the header.`);
  if (rows < 1) throw new Error("The Serials tab is empty. Import serials_for_google_sheet.csv into it.");
  // Plain values are lighter than display values; a code turned into a number shows up as a non-string.
  const values = sheet.getRange(2, 1, rows, 1).getValues().map((r) => r[0]);
  const bad = values.filter((v) => typeof v !== "string" || !/^[A-Z0-9]{6}$/.test(v));
  const unique = new Set(values.map(String)).size;
  Logger.log(`Serials: ${values.length}, unique: ${unique}, malformed: ${bad.length}`);
  if (bad.length) Logger.log("Malformed examples (re-import with text conversion OFF): " + bad.slice(0, 10).join(", "));
  // Read-only lookup test: finds the last serial without marking it as checked.
  const last = String(values[values.length - 1]);
  const found = sheet.getRange(2, 1, rows, 1).createTextFinder(last).matchEntireCell(true).findNext();
  Logger.log(`Lookup test for ${last}: ${found ? "found on row " + found.getRow() : "NOT FOUND"}`);
  Logger.log(bad.length === 0 && unique === values.length && found ? "Setup OK." : "Setup has problems, see above.");
}

/** Smallest possible test: run this if checkSetup fails, to see if the script can run at all. */
function ping() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  Logger.log("Spreadsheet: " + ss.getName() + " | tabs: " + ss.getSheets().map((s) => s.getName()).join(", "));
}
