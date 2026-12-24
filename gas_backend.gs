/**
 * 廣達護河行動 × 國際教育 — Google Apps Script 即時收集後端（v2 三關鷹架版）
 */
const SHEET_NAME = 'Submissions';

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow([
      'id','submittedAt','className','seatNo','studentName','teamName',
      'localProblem','intlCase','sentence','recipe',
      'blockScore','blockTotal','simBestScore','simLeaked','simFindings',
      'pledgeZh','pledgeEn','rawJson'
    ]);
  }
  return sheet;
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData && e.postData.contents ? e.postData.contents : '{}');
    const sheet = getOrCreateSheet();
    const recordId = data.id || ('sub_' + Date.now() + '_' + Math.floor(Math.random() * 1000));
    const submittedAt = data.submittedAt || new Date().toISOString();
    sheet.appendRow([
      recordId, submittedAt,
      data.className || '', data.seatNo || '', data.studentName || '', data.teamName || '',
      data.localProblem || '', data.intlCase || '', data.sentence || '',
      JSON.stringify(data.recipe || {}),
      data.blockScore != null ? data.blockScore : 0,
      data.blockTotal != null ? data.blockTotal : 4,
      data.sim && data.sim.bestScore != null ? data.sim.bestScore : 0,
      data.sim && data.sim.leaked != null ? data.sim.leaked : 0,
      data.sim && Array.isArray(data.sim.findings) ? data.sim.findings.join('；') : '',
      data.pledgeZh || '', data.pledgeEn || '',
      JSON.stringify(Object.assign({}, data, { id: recordId, submittedAt: submittedAt }))
    ]);
    return jsonResponse({ ok: true, id: recordId });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function doGet() {
  try {
    const sheet = getOrCreateSheet();
    const rows = sheet.getDataRange().getValues();
    if (valuesOrEmpty(rows)) return jsonResponse({ ok: true, items: [] });
    const items = [];
    for (let i = 1; i < rows.length; i++) {
      try { items.push(JSON.parse(rows[i][17])); } catch (err) {}
    }
    return jsonResponse({ ok: true, items: items });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function valuesOrEmpty(rows) { return !rows || rows.length <= 1; }
function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
