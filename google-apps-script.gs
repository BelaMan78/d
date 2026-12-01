/**
 * Score sync for the Private Student Video Portfolio.
 * Paste this into a Google Sheet's Apps Script editor (Extensions → Apps Script).
 * It only ever stores ENCRYPTED score records: the sheet owner can't read names or scores.
 *
 * Setup: Project Settings → Script properties → add property TOKEN = a long random text
 * (at least 16 characters). Put the same token in the site: Site settings → Sync token.
 * Then Deploy → New deployment → type "Web app", Execute as "Me", Who has access "Anyone".
 */
const SHEET_NAME = 'scores';

function sheet_() {
  const ss = SpreadsheetApp.getActive();
  return ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
}
function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return out_({ok: false, error: 'use POST'});
}

function doPost(e) {
  let req;
  try { req = JSON.parse(e.postData.contents); } catch (x) { return out_({ok: false, error: 'bad request'}); }
  const token = PropertiesService.getScriptProperties().getProperty('TOKEN');
  if (!token || req.token !== token) return out_({ok: false, error: 'wrong token'});

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = sheet_();
    const values = sh.getDataRange().getValues();   // columns: id, kid, iv, ct, t

    if (req.op === 'list') {
      const recs = values.filter(r => r[0]).map(r => ({id: String(r[0]), kid: String(r[1]), iv: String(r[2]), ct: String(r[3]), t: Number(r[4])}));
      return out_({ok: true, recs: recs});
    }

    if (req.op === 'put') {
      const index = {};
      values.forEach((r, i) => { if (r[0]) index[r[0]] = i + 1; });
      (req.recs || []).slice(0, 500).forEach(r => {
        if (!/^[a-f0-9]{16,64}$/.test(r.id) || typeof r.ct !== 'string' || r.ct.length > 45000) return;
        const row = [r.id, String(r.kid), String(r.iv), r.ct, Number(r.t) || 0];
        const at = index[r.id];
        if (at) {
          const current = Number(sh.getRange(at, 5).getValue()) || 0;
          if (current > row[4] && !req.force) return;     // keep the newer version
          sh.getRange(at, 1, 1, 5).setValues([row]);
        } else {
          sh.appendRow(row);
          index[r.id] = sh.getLastRow();
        }
      });
      return out_({ok: true});
    }

    return out_({ok: false, error: 'unknown op'});
  } finally {
    lock.releaseLock();
  }
}
