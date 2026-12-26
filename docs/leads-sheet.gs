/* Adds website enquiries and brochure requests to the "Leads" tab of the "SkillSync All Leads" sheet.

   Setting it up (signed in to the Google account that owns the sheet):
   1. In the sheet: Extensions > Apps Script. If a project with code is already there, stop and check it first.
      Otherwise replace the empty code with this file and save.
   2. Project Settings > Script Properties: add LEADS_TOKEN with a long random secret. Never write it in this file.
   3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
   4. In Hostinger, set LEADS_SHEET_URL to the web app address (it ends in /exec) and LEADS_SHEET_TOKEN to the secret.
   After changing this code: Deploy > Manage deployments > edit > New version. The address stays the same.

   A new row goes under the last row that has a "Received (IST)" value, with Status "New". Its date takes the look of the
   date above it. Columns the website does not fill are left alone.
   It answers only yes or no and never returns anything from the sheet.

   @OnlyCurrentDoc */

// Column heading in the sheet: name of the value the website sends.
var COLUMNS = {
  'Received (IST)': 'received',
  'Form': 'form',
  'Name': 'name',
  'Phone': 'phone',
  'Email': 'email',
  'Program': 'program',
  'I am a': 'goal',
  'Message': 'message',
  'Page': 'page',
  'Campaign': 'campaign',
  'Lead ID': 'leadId'
};

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var secret = PropertiesService.getScriptProperties().getProperty('LEADS_TOKEN');
    if (!secret || data.token !== secret) return answer(false);

    var lock = LockService.getScriptLock();
    lock.waitLock(8000);
    try {
      var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Leads');
      var heads = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(function (h) { return String(h).trim(); });
      // A renamed column would lose data without anyone noticing, so refuse instead.
      if (Object.keys(COLUMNS).concat('Status').some(function (h) { return heads.indexOf(h) < 0; })) return answer(false);
      addLead(sheet, heads, data);
      SpreadsheetApp.flush();
    } finally {
      lock.releaseLock();
    }
    return answer(true);
  } catch (err) {
    return answer(false);
  }
}

function addLead(sheet, heads, data) {
  var column = function (h) { return heads.indexOf(h) + 1; };
  var when = received(data.received);

  // The tab has empty formatted rows below the data, so look for the last date, not the last row.
  var dateColumn = column('Received (IST)');
  var dates = sheet.getRange(1, dateColumn, sheet.getMaxRows(), 1).getValues();
  var last = dates.length;
  while (last > 1 && dates[last - 1][0] === '') last--;
  var row = last + 1;
  while (row <= sheet.getMaxRows() && !isEmpty(sheet, row, heads.length)) row++;
  if (row > sheet.getMaxRows()) sheet.insertRowAfter(sheet.getMaxRows());

  Object.keys(COLUMNS).forEach(function (h) {
    if (COLUMNS[h] !== 'received') sheet.getRange(row, column(h)).setValue(asText(data[COLUMNS[h]]));
  });
  sheet.getRange(row, column('Status')).setValue('New');
  var cell = sheet.getRange(row, dateColumn);
  if (last > 1 && typeof dates[last - 1][0] === 'string') {
    cell.setValue("'" + when.text); // this column holds plain text, so match it
  } else {
    cell.setNumberFormat(last > 1 ? sheet.getRange(last, dateColumn).getNumberFormat() : 'd mmm yyyy, hh:mm');
    cell.setValue(when.serial);
  }
}

function isEmpty(sheet, row, width) {
  return sheet.getRange(row, 1, 1, width).getValues()[0].every(function (v) { return v === ''; });
}

/* "2026-12-26 17:25:09", India time. Sheets keeps a date-time as days since 30 Dec 1899, without a time zone. Writing that
   number shows India time whatever time zone the sheet or this script is set to. */
function received(value) {
  var p = /^(\d{4})-(\d\d)-(\d\d) (\d\d):(\d\d):(\d\d)$/.exec(value).slice(1).map(Number);
  var month = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[p[1] - 1];
  var two = function (n) { return (n < 10 ? '0' : '') + n; };
  return {
    serial: Date.UTC(p[0], p[1] - 1, p[2], p[3], p[4], p[5]) / 86400000 + 25569,
    text: p[2] + ' ' + month + ' ' + p[0] + ', ' + two(p[3]) + ':' + two(p[4])
  };
}

/* A leading ' tells Sheets "this is text": it is not shown, a formula cannot run, and a phone number keeps its + and zeros. */
function asText(value) {
  var text = String(value == null ? '' : value).slice(0, 5000);
  return !text || text.charAt(0) === "'" ? text : "'" + text;
}

function answer(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}
