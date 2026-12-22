const KEY = 'DOI-THANH-MA-BI-MAT-DAI';   // chỉ sửa trên script.google.com, không đưa mã thật lên GitHub
const NAME = 'LazyNihon_CloudData.json';
const out = s => ContentService.createTextOutput(s).setMimeType(ContentService.MimeType.JSON);
const file = () => { const f = DriveApp.getFilesByName(NAME); return f.hasNext() ? f.next() : DriveApp.createFile(NAME, '{}'); };
function doGet(e) {
  if (e.parameter.key !== KEY) return out('{"error":"sai key"}');
  return out(file().getBlob().getDataAsString() || '{}');
}
function doPost(e) {
  if (e.parameter.key !== KEY) return out('{"error":"sai key"}');
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    JSON.parse(e.postData.contents);
    const f = file(), day = 'backup-' + new Date().getDay() + '-' + NAME;
    const old = DriveApp.getFilesByName(day);
    const b = old.hasNext() ? old.next() : DriveApp.createFile(day, '{}');
    b.setContent(f.getBlob().getDataAsString());
    f.setContent(e.postData.contents);
    return out('{"ok":true}');
  } finally { lock.releaseLock(); }
}
