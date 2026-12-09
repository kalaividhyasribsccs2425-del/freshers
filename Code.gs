// Google Apps Script – Fresher's Feista 2K26 backend
const ADMIN_KEY = 'pallavan2k26';   // admin page password – maathikalam

function doPost(e) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sh.getLastRow() === 0) sh.appendRow(['Time', 'Name', 'Roll Number', 'Food']);
  const d = JSON.parse(e.postData.contents);
  sh.appendRow([new Date(), d.name, d.roll, d.food]);
  return ContentService.createTextOutput('ok');
}

function doGet(e) {
  const out = o => ContentService.createTextOutput(JSON.stringify(o))
    .setMimeType(ContentService.MimeType.JSON);
  if (!e || !e.parameter || e.parameter.key !== ADMIN_KEY) return out({ error: 'Wrong key' });
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  const rows = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 4).getValues() : [];
  const list = rows.map(r => ({ time: r[0], name: r[1], roll: String(r[2]), food: r[3] }));
  return out({
    total: list.length,
    veg: list.filter(x => x.food === 'Veg').length,
    nonveg: list.filter(x => x.food === 'Non-Veg').length,
    list: list
  });
}
