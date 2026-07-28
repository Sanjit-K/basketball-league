const SHEET_NAME = "DIH Cup Signups";
const GUARANTEED_TEAM_LIMIT = 10;
const NON_COUNTING_STATUSES = ["declined", "withdrawn"];
const HEADERS = [
  "Submitted At",
  "Reference ID",
  "Team Name",
  "Captain Name",
  "Email",
  "Phone",
  "Player 1",
  "Player 2",
  "Player 3",
  "Player 4",
  "Player 5",
  "Terms Accepted",
  "Status",
];

function doPost(event) {
  const lock = LockService.getScriptLock();

  try {
    lock.waitLock(10000);

    const payload = JSON.parse(event.postData.contents || "{}");
    const expectedSecret =
      PropertiesService.getScriptProperties().getProperty(
        "DIH_CUP_WEBHOOK_SECRET",
      ) || "";

    if (expectedSecret && payload.webhookSecret !== expectedSecret) {
      return jsonResponse({
        ok: false,
        status: 401,
        message: "Unauthorized registration request.",
      });
    }

    const fieldErrors = validatePayload(payload);

    if (Object.keys(fieldErrors).length) {
      return jsonResponse({
        ok: false,
        status: 400,
        message: "Check the highlighted registration fields.",
        fieldErrors,
      });
    }

    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const sheet =
      spreadsheet.getSheetByName(SHEET_NAME) ||
      spreadsheet.insertSheet(SHEET_NAME);

    ensureHeaders(sheet);

    const existingRows = getRegistrationRows(sheet);
    const activeRows = existingRows.filter(isCountingRegistration);
    const normalizedTeamName = normalize(payload.teamName);
    const normalizedEmail = normalize(payload.email);
    const duplicate = activeRows.find(
      (row) =>
        normalize(row[1]) === normalizedTeamName ||
        normalize(row[3]) === normalizedEmail,
    );

    if (duplicate) {
      const duplicateStatus = clean(duplicate[11]) || "Pending";

      return jsonResponse({
        ok: false,
        status: 409,
        message:
          "That team name or captain email is already registered.",
        referenceId: clean(duplicate[0]),
        registrationStatus: duplicateStatus,
        waitlisted: normalize(duplicateStatus) === "waitlisted",
      });
    }

    const referenceId =
      clean(payload.referenceId) ||
      `DIH-${Utilities.getUuid().slice(0, 8).toUpperCase()}`;
    const registrationStatus =
      activeRows.length >= GUARANTEED_TEAM_LIMIT
        ? "Waitlisted"
        : "Pending";

    sheet.appendRow([
      payload.submittedAt || new Date().toISOString(),
      referenceId,
      clean(payload.teamName),
      clean(payload.captainName),
      clean(payload.email).toLowerCase(),
      clean(payload.phone),
      ...payload.playerRoster.map(clean),
      payload.rulesAccepted === true ? "Yes" : "No",
      registrationStatus,
    ]);

    return jsonResponse({
      ok: true,
      message:
        registrationStatus === "Waitlisted"
          ? "Your team has been added to the DIH Cup waitlist."
          : "Your team registration was saved.",
      referenceId,
      registrationStatus,
      waitlisted: registrationStatus === "Waitlisted",
    });
  } catch (error) {
    return jsonResponse({
      ok: false,
      status: 500,
      message: "The registration sheet could not save this entry.",
    });
  } finally {
    if (lock.hasLock()) {
      lock.releaseLock();
    }
  }
}

function doGet(event) {
  const params = (event && event.parameter) || {};

  if (params.action !== "status") {
    return jsonResponse({
      ok: false,
      status: 400,
      message: "Unknown request.",
    });
  }

  const expectedSecret =
    PropertiesService.getScriptProperties().getProperty(
      "DIH_CUP_WEBHOOK_SECRET",
    ) || "";

  if (expectedSecret && params.webhookSecret !== expectedSecret) {
    return jsonResponse({
      ok: false,
      status: 401,
      message: "Unauthorized status request.",
    });
  }

  const referenceId = normalize(params.referenceId);
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet || !referenceId) {
    return jsonResponse({
      ok: false,
      status: 404,
      message: "Registration not found.",
    });
  }

  const registration = getRegistrationRows(sheet).find(
    (row) => normalize(row[0]) === referenceId,
  );

  if (!registration) {
    return jsonResponse({
      ok: false,
      status: 404,
      message: "Registration not found.",
    });
  }

  const registrationStatus = clean(registration[11]) || "Pending";

  return jsonResponse({
    ok: true,
    message:
      registrationStatus === "Waitlisted"
        ? "Your team has been added to the DIH Cup waitlist."
        : "Your team registration was saved.",
    referenceId: clean(registration[0]),
    registrationStatus,
    waitlisted: normalize(registrationStatus) === "waitlisted",
  });
}

function getRegistrationRows(sheet) {
  const rowCount = Math.max(sheet.getLastRow() - 1, 0);

  return rowCount > 0
    ? sheet.getRange(2, 2, rowCount, 12).getValues()
    : [];
}

function isCountingRegistration(row) {
  const teamName = clean(row[1]);
  const status = normalize(row[11]);

  return Boolean(teamName) && !NON_COUNTING_STATUSES.includes(status);
}

function validatePayload(payload) {
  const errors = {};

  if (clean(payload.teamName).length < 2) {
    errors.teamName = "Enter a team name.";
  }

  if (clean(payload.captainName).length < 2) {
    errors.captainName = "Enter the captain's name.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean(payload.email))) {
    errors.email = "Enter a valid email address.";
  }

  if (!/^[0-9+().\-\s]{7,}$/.test(clean(payload.phone))) {
    errors.phone = "Enter a valid phone number.";
  }

  if (
    !Array.isArray(payload.playerRoster) ||
    payload.playerRoster.length !== 5 ||
    payload.playerRoster.some((player) => clean(player).length < 2)
  ) {
    errors.playerRoster = "Add exactly five players.";
  }

  if (payload.rulesAccepted !== true) {
    errors.rulesAccepted = "Accept the tournament terms to continue.";
  }

  return errors;
}

function ensureHeaders(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.autoResizeColumns(1, HEADERS.length);
  }
}

function clean(value) {
  return typeof value === "string" ? value.trim() : "";
}

function normalize(value) {
  return String(value || "").trim().toLowerCase();
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(
    JSON.stringify(payload),
  ).setMimeType(ContentService.MimeType.JSON);
}
