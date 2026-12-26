/* Adds website form entries to the "Leads" tab of the "SkillSync All Leads" sheet.

   Setting it up (signed in to the Google account that owns the sheet):
   1. In the sheet: Extensions > Apps Script. If a project with code is already there, stop and check it first.
      Otherwise replace the empty code with this file and save.
   2. Project Settings > Script Properties: add LEADS_TOKEN with a long random secret. Never write it in this file.
   3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
   4. In Hostinger, set LEADS_SHEET_URL to the web app address (it ends in /exec) and LEADS_SHEET_TOKEN to the secret.
   After changing this code: Deploy > Manage deployments > edit > New version. The address stays the same.

   It only ever adds a row and answers yes or no. It never returns anything from the sheet.

   @OnlyCurrentDoc */

// Column heading in the sheet: name of the value the website sends. Columns not listed here stay empty.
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
      if (Object.keys(COLUMNS).some(function (h) { return heads.indexOf(h) < 0; })) return answer(false);
      sheet.appendRow(heads.map(function (h) { return COLUMNS[h] ? cell(COLUMNS[h], data[COLUMNS[h]]) : ''; }));
      SpreadsheetApp.flush();
    } finally {
      lock.releaseLock();
    }
    return answer(true);
  } catch (err) {
    return answer(false);
  }
}

/* A leading ' tells Sheets "this is text": it is not shown, a formula cannot run, and a phone number keeps its + and zeros. */
function cell(key, value) {
  var text = String(value == null ? '' : value).slice(0, 5000);
  if (!text || key === 'received') return /^[\d :-]*$/.test(text) ? text : "'" + text;
  return text.charAt(0) === "'" ? text : "'" + text;
}

function answer(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}
