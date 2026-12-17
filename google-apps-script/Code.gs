/**
 * ============================================================
 *  Kaushik & Indira — RSVP sheet (Google Apps Script)   v2
 * ============================================================
 *
 *  Captures BOTH events for every guest, one row per guest:
 *    • Wedding Ceremony  (Fri 12 Feb 2027)  → answer + number of guests
 *    • Wedding Reception (Sat 13 Feb 2027)  → answer + number of guests
 *
 *  Guests can come back and change their answer. Their row is updated
 *  (never duplicated) when either
 *    – they use the same phone / browser (a hidden "guest key"), or
 *    – they enter the same phone number from any device.
 *
 *  SET-UP (once):
 *   1. Open the Google Sheet → Extensions → Apps Script.
 *   2. Delete everything in Code.gs, paste this whole file, Save.
 *   3. Make sure the box next to ▷ Run says "setup" → Run → allow access.
 *      The log at the bottom must end with "✓ Setup complete".
 *   4. Deploy → Manage deployments → ✏️ → Version: "New version" → Deploy.
 *      (First time ever: Deploy → New deployment → Web app,
 *       Execute as: Me, Who has access: Anyone.)
 */

var VERSION = 2;

var CONFIG = {
  // Your RSVP Google Sheet (from its link: docs.google.com/spreadsheets/d/<THIS PART>/edit)
  SHEET_ID: '1c9ydUOrhSgA9NqlqxBizEiNqpT1ZVytcyevwllAJENU',
  RESPONSES_SHEET: 'RSVP Responses',
  DASHBOARD_SHEET: 'Dashboard',
  CEREMONY: 'Wedding Ceremony',
  RECEPTION: 'Wedding Reception',
  MAX_GUESTS: 10,          // keep in sync with src/config/wedding.ts → rsvp.maxGuests
  MIN_FILL_MS: 2500,       // forms filled faster than this are treated as bots
  MAX_PER_MINUTE: 40,      // flood protection for the whole form
  DEADLINE: '',            // optional 'YYYY-MM-DD'; after it new RSVPs are refused
};

var HEADERS = [
  'First Response',            // A  1
  'Last Updated',              // B  2
  'Guest Name',                // C  3
  'Family Name',               // D  4
  'Phone',                     // E  5
  'Ceremony (Fri 12 Feb)',     // F  6
  'Ceremony Guests',           // G  7
  'Reception (Sat 13 Feb)',    // H  8
  'Reception Guests',          // I  9
  'Accompanying Guest Names',  // J 10
  'Dietary Requirements',      // K 11
  'Blessings / Message',       // L 12
  'Times Changed',             // M 13
  'Submission ID',             // N 14 (hidden)
  'Guest Key',                 // O 15 (hidden)
];
var COL = { first: 1, updated: 2, name: 3, family: 4, phone: 5, cer: 6, cerN: 7, rec: 8, recN: 9,
            names: 10, diet: 11, msg: 12, changes: 13, sub: 14, key: 15 };

var STATUSES = ['Attending', 'Not attending', 'Not sure'];

/* ------------------------------------------------------------ */
/*  ▶ RUN THIS ONE: "setup" (it is first, so the Run button picks it) */
/* ------------------------------------------------------------ */
function setup() {
  var ss = spreadsheet_();
  console.log('Sheet: ' + ss.getName() + '  (' + ss.getUrl() + ')');
  PropertiesService.getScriptProperties().setProperty('SHEET_ID', ss.getId());

  /* ---------- RSVP Responses ---------- */
  var sh = ss.getSheetByName(CONFIG.RESPONSES_SHEET);
  if (sh && !hasCurrentHeaders_(sh)) {
    // An older layout: keep it (nothing is deleted) and start a clean sheet.
    var oldName = 'Old responses ' + Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH-mm');
    sh.setName(oldName);
    console.log('Renamed the old tab to "' + oldName + '"');
    sh = null;
  }
  if (!sh) {
    sh = ss.insertSheet(CONFIG.RESPONSES_SHEET, 0);
    console.log('Created tab "' + CONFIG.RESPONSES_SHEET + '"');
  }
  formatResponses_(sh);

  /* ---------- Dashboard ---------- */
  var db = ss.getSheetByName(CONFIG.DASHBOARD_SHEET) || ss.insertSheet(CONFIG.DASHBOARD_SHEET, 1);
  buildDashboard_(db);
  console.log('Built tab "' + CONFIG.DASHBOARD_SHEET + '"');

  console.log('✓ Setup complete. Now: Deploy → Manage deployments → ✏️ → Version: New version → Deploy.');
  safeAlert_('Setup complete ✓\n\nNow: Deploy → Manage deployments → ✏️ → Version: New version → Deploy.');
}

/** Adds an "RSVP" menu to the sheet, so setup can also be run from there. */
function onOpen() {
  SpreadsheetApp.getUi().createMenu('RSVP').addItem('Set up / repair sheets', 'setup').addToUi();
}

/* ------------------------------------------------------------ */
/*  Web app                                                      */
/* ------------------------------------------------------------ */

/** Health check: open the /exec link in a browser. */
function doGet() {
  return json_({ ok: true, service: 'wedding-rsvp', version: VERSION, events: [CONFIG.CEREMONY, CONFIG.RECEPTION] });
}

function doPost(e) {
  try {
    var body = (e && e.postData && e.postData.contents) || '';
    if (body.length > 10000) return json_({ ok: false, error: 'Request too large.' });

    var d;
    try { d = JSON.parse(body); } catch (err) { return json_({ ok: false, error: 'Invalid request.' }); }

    // Spam traps: pretend success so bots learn nothing
    if (str_(d.website, 200)) return json_({ ok: true });
    if (Number(d.elapsedMs) > 0 && Number(d.elapsedMs) < CONFIG.MIN_FILL_MS) return json_({ ok: true });
    if (!rateOk_()) return json_({ ok: false, error: 'Too many responses right now. Please try again in a minute.' });
    if (CONFIG.DEADLINE && new Date() > new Date(CONFIG.DEADLINE + 'T23:59:59'))
      return json_({ ok: false, error: 'RSVPs are now closed.' });

    var r = {
      submissionId: str_(d.submissionId, 80),
      guestKey: str_(d.guestKey, 80),
      name: str_(d.guestName, 100),
      family: str_(d.familyName, 100),
      phone: str_(d.phone, 25),
      cer: str_(d.attendance, 20),
      cerN: Math.floor(Number(d.numberAttending) || 0),
      rec: str_(d.receptionAttendance, 20),
      recN: Math.floor(Number(d.receptionNumberAttending) || 0),
      names: str_(d.guestNames, 500),
      diet: str_(d.dietary, 200),
      msg: str_(d.message, 1000),
    };

    if (!r.submissionId) return json_({ ok: false, error: 'Missing submission ID.' });
    if (r.name.length < 2) return json_({ ok: false, error: 'Please enter your name.' });
    if (STATUSES.indexOf(r.cer) === -1) return json_({ ok: false, error: 'Please choose whether you will attend the ceremony.' });
    if (r.cer === 'Attending') {
      if (r.cerN < 1 || r.cerN > CONFIG.MAX_GUESTS) return json_({ ok: false, error: 'Please check the number of ceremony guests.' });
    } else r.cerN = 0;
    if (r.rec && STATUSES.indexOf(r.rec) === -1) return json_({ ok: false, error: 'Please choose whether you will attend the reception.' });
    if (r.rec === 'Attending') {
      if (r.recN < 1 || r.recN > CONFIG.MAX_GUESTS) return json_({ ok: false, error: 'Please check the number of reception guests.' });
    } else r.recN = 0;

    var lock = LockService.getScriptLock();
    lock.waitLock(15000);
    try {
      var sh = responsesSheet_();
      var now = new Date();

      // Same submission ID → a retry / double tap: nothing new to write.
      if (findRow_(sh, COL.sub, r.submissionId) > 0) return json_({ ok: true, duplicate: true });

      // Is this guest changing an earlier answer?
      var row = findRow_(sh, COL.key, r.guestKey);
      if (row < 0) row = findPhoneRow_(sh, r.phone, r.name);

      var values = [
        now,
        now,
        safe_(r.name),
        safe_(r.family),
        r.phone ? "'" + r.phone : '',     // kept as text so + and leading 0 survive
        r.cer,
        r.cerN,
        r.rec || '—',
        r.recN,
        safe_(r.names),
        safe_(r.diet),
        safe_(r.msg),
        0,
        r.submissionId,
        r.guestKey,
      ];

      if (row > 0) {
        var old = sh.getRange(row, 1, 1, HEADERS.length).getValues()[0];
        values[0] = old[0] || now;                          // keep first response time
        values[COL.changes - 1] = (Number(old[COL.changes - 1]) || 0) + 1;
        if (!r.guestKey) values[COL.key - 1] = old[COL.key - 1];
        sh.getRange(row, 1, 1, HEADERS.length).setValues([values]);
        return json_({ ok: true, updated: true });
      }

      sh.appendRow(values);
      return json_({ ok: true });
    } finally {
      lock.releaseLock();
    }
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'Server error. Please try again.' });
  }
}

function formatResponses_(sh) {
  sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS])
    .setFontWeight('bold').setFontColor('#FFF8E9').setBackground('#641C27')
    .setVerticalAlignment('middle').setHorizontalAlignment('center').setWrap(true);
  sh.setFrozenRows(1);
  sh.setFrozenColumns(3);
  sh.setRowHeight(1, 40);
  var widths = [145, 145, 170, 140, 125, 130, 85, 130, 85, 220, 180, 300, 75, 100, 100];
  widths.forEach(function (w, i) { sh.setColumnWidth(i + 1, w); });
  sh.getRange('A2:B').setNumberFormat('mmm d, yyyy h:mm am/pm');
  sh.getRange('F2:I').setHorizontalAlignment('center');
  sh.getRange('M2:M').setHorizontalAlignment('center');
  sh.getRange('J2:L').setWrap(true);
  sh.hideColumns(COL.sub, 2);

  // Coloured answers for both events
  var cer = sh.getRange('F2:F'), rec = sh.getRange('H2:H');
  var colours = [['Attending', '#4C8C4A', '#FFFFFF'], ['Not attending', '#B3443A', '#FFFFFF'], ['Not sure', '#E8C04A', '#3B1018']];
  var rules = [];
  colours.forEach(function (c) {
    rules.push(SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(c[0])
      .setBackground(c[1]).setFontColor(c[2]).setBold(true).setRanges([cer, rec]).build());
  });
  sh.setConditionalFormatRules(rules);
}

function buildDashboard_(db) {
  db.clear();
  db.getCharts().forEach(function (c) { db.removeChart(c); });
  db.setConditionalFormatRules([]);
  db.showColumns(1, db.getMaxColumns());

  var R = "'" + CONFIG.RESPONSES_SHEET + "'!";
  db.getRange('A1').setValue('Kaushik & Indira · RSVP Dashboard').setFontSize(18).setFontWeight('bold').setFontColor('#641C27');
  db.getRange('A2').setFormula('="Updates by itself · last response: "&IFERROR(TEXT(MAX(' + R + 'B2:B),"mmm d, h:mm am/pm"),"none yet")')
    .setFontColor('#8C6A2C').setFontStyle('italic');

  var count = function (col, v) { return '=COUNTIF(' + R + col + '2:' + col + ',"' + v + '")'; };
  var events = [
    ['', 'Wedding Ceremony\nFri 12 Feb', 'Reception\nSat 13 Feb'],
    ['Total guests coming', '=SUM(' + R + 'G2:G)', '=SUM(' + R + 'I2:I)'],
    ['Families attending', count('F', 'Attending'), count('H', 'Attending')],
    ['Not attending', count('F', 'Not attending'), count('H', 'Not attending')],
    ['Not sure yet', count('F', 'Not sure'), count('H', 'Not sure')],
  ];
  db.getRange('A4:C8').setValues(events);
  db.getRange('A4:C4').setFontWeight('bold').setBackground('#641C27').setFontColor('#FFF8E9').setWrap(true).setHorizontalAlignment('center');
  db.getRange('A5:C5').setFontWeight('bold').setFontSize(14).setBackground('#E3F1E0');
  db.getRange('A6:C8').setBackground('#FFF8E9');
  db.getRange('B5:C8').setHorizontalAlignment('center');
  db.getRange('A4:C8').setBorder(true, true, true, true, true, true, '#C5A15A', SpreadsheetApp.BorderStyle.SOLID);
  db.setRowHeight(4, 40);

  var totals = [
    ['Summary', ''],
    ['RSVPs received', '=COUNTA(' + R + 'C2:C)'],
    ['Answers changed by guests', '=SUM(' + R + 'M2:M)'],
    ['With dietary needs', '=COUNTIF(' + R + 'K2:K,"?*")'],
    ['Blessings received', '=COUNTIF(' + R + 'L2:L,"?*")'],
  ];
  db.getRange('A10:B14').setValues(totals);
  db.getRange('A10:B10').setFontWeight('bold').setBackground('#641C27').setFontColor('#FFF8E9');
  db.getRange('A11:B14').setBackground('#FFF8E9');
  db.getRange('B11:B14').setHorizontalAlignment('center');
  db.getRange('A10:B14').setBorder(true, true, true, true, true, true, '#C5A15A', SpreadsheetApp.BorderStyle.SOLID);

  db.getRange('A17').setValue('Who is coming').setFontWeight('bold').setFontColor('#641C27').setFontSize(12);
  db.getRange('A18:E18').setValues([['Guest', 'Ceremony', 'Guests', 'Reception', 'Guests']]).setFontWeight('bold').setBackground('#F1E4C4');
  db.getRange('A19').setFormula('=IFERROR(SORT(FILTER({' + R + 'C2:C,' + R + 'F2:F,' + R + 'G2:G,' + R + 'H2:H,' + R + 'I2:I},' + R + 'C2:C<>""),1,TRUE),"—")');

  db.getRange('G17').setValue('Dietary requirements').setFontWeight('bold').setFontColor('#641C27').setFontSize(12);
  db.getRange('G18:H18').setValues([['Guest', 'Requirement']]).setFontWeight('bold').setBackground('#F1E4C4');
  db.getRange('G19').setFormula('=IFERROR(FILTER({' + R + 'C2:C,' + R + 'K2:K},' + R + 'K2:K<>""),"—")');

  db.getRange('J17').setValue('Blessings & messages').setFontWeight('bold').setFontColor('#641C27').setFontSize(12);
  db.getRange('J18:K18').setValues([['Guest', 'Message']]).setFontWeight('bold').setBackground('#F1E4C4');
  db.getRange('J19').setFormula('=IFERROR(FILTER({' + R + 'C2:C,' + R + 'L2:L},' + R + 'L2:L<>""),"—")');

  [[1, 210], [2, 120], [3, 110], [4, 110], [5, 70], [6, 24], [7, 160], [8, 220], [9, 24], [10, 160], [11, 320]]
    .forEach(function (w) { db.setColumnWidth(w[0], w[1]); });
  db.getRange('H19:H').setWrap(true);
  db.getRange('K19:K').setWrap(true);

  try {
  var chart = db.newChart()
    .setChartType(Charts.ChartType.COLUMN)
    .addRange(db.getRange('A4:C5'))
    .setTransposeRowsAndColumns(true)
    .setNumHeaders(1)
    .setOption('title', 'Guests coming')
    .setOption('colors', ['#641C27'])
    .setOption('legend', { position: 'none' })
    .setOption('width', 420)
    .setOption('height', 260)
    .setPosition(3, 5, 0, 0)
    .build();
  db.insertChart(chart);
  } catch (e) { console.log('Chart skipped: ' + e); }

  db.setFrozenRows(2);
  db.setHiddenGridlines(true);
}

/** Run from the editor: adds one sample row, then changes it (check "Times Changed" = 1). */
function testSubmit() {
  var key = 'test-key-' + new Date().getTime();
  var send = function (cer, rec) {
    return doPost({ postData: { contents: JSON.stringify({
      submissionId: 'test-' + new Date().getTime() + Math.random(),
      guestKey: key, guestName: 'Test Guest (delete me)', familyName: 'Test Family', phone: '+1 408 555 0100',
      attendance: cer, numberAttending: cer === 'Attending' ? 2 : 0,
      receptionAttendance: rec, receptionNumberAttending: rec === 'Attending' ? 3 : 0,
      guestNames: 'Test Companion', dietary: 'No onion / garlic', message: 'Best wishes!', website: '', elapsedMs: 10000,
    }) } }).getContent();
  };
  console.log('new:     ' + send('Attending', 'Not sure'));
  console.log('changed: ' + send('Attending', 'Attending'));
}

/* ------------------------------------------------------------ */
/*  Helpers                                                      */
/* ------------------------------------------------------------ */
function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function str_(v, max) {
  return String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);
}

/** Stops guest text from being run as a spreadsheet formula. */
function safe_(v) {
  return /^[=+\-@\t\r]/.test(v) ? "'" + v : v;
}

function hasCurrentHeaders_(sh) {
  if (sh.getLastColumn() < HEADERS.length) return false;
  var h = sh.getRange(1, 1, 1, HEADERS.length).getValues()[0];
  return HEADERS.every(function (x, i) { return String(h[i]) === x; });
}

/** The RSVP spreadsheet, whether this script is attached to it or stands alone. */
function spreadsheet_() {
  var active = null;
  try { active = SpreadsheetApp.getActiveSpreadsheet(); } catch (e) {}
  if (active) return active;
  var id = PropertiesService.getScriptProperties().getProperty('SHEET_ID') || CONFIG.SHEET_ID;
  return SpreadsheetApp.openById(id);
}

function responsesSheet_() {
  var ss = spreadsheet_();
  var sh = ss.getSheetByName(CONFIG.RESPONSES_SHEET);
  if (!sh) {
    sh = ss.insertSheet(CONFIG.RESPONSES_SHEET, 0);
    formatResponses_(sh);
  }
  return sh;
}

/** Row where column `col` exactly equals `value`, or -1. */
function findRow_(sheet, col, value) {
  if (!value) return -1;
  var last = sheet.getLastRow();
  if (last < 2) return -1;
  var hit = sheet.getRange(2, col, last - 1, 1).createTextFinder(value).matchEntireCell(true).findNext();
  return hit ? hit.getRow() : -1;
}

/**
 * Row with the same phone number (last 10 digits) AND the same first name, or -1.
 * The name check means one person can RSVP for several families with one phone.
 */
function findPhoneRow_(sheet, phone, name) {
  var want = digits_(phone);
  if (want.length < 7) return -1;
  var last = sheet.getLastRow();
  if (last < 2) return -1;
  var vals = sheet.getRange(2, COL.name, last - 1, COL.phone - COL.name + 1).getValues();
  for (var i = vals.length - 1; i >= 0; i--) {
    if (digits_(vals[i][COL.phone - COL.name]) === want && firstName_(vals[i][0]) === firstName_(name)) return i + 2;
  }
  return -1;
}

function firstName_(v) {
  return String(v == null ? '' : v).toLowerCase().replace(/^'/, '').trim().split(/\s+/)[0] || '';
}

function digits_(v) {
  return String(v == null ? '' : v).replace(/\D/g, '').slice(-10);
}

function rateOk_() {
  var cache = CacheService.getScriptCache();
  var key = 'rate-' + Math.floor(new Date().getTime() / 60000);
  var n = Number(cache.get(key) || 0) + 1;
  cache.put(key, String(n), 120);
  return n <= CONFIG.MAX_PER_MINUTE;
}

function safeAlert_(msg) {
  try { SpreadsheetApp.getUi().alert(msg); } catch (e) { console.log(msg); }
}
