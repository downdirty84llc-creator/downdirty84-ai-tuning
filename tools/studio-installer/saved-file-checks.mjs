// Pure byte checks shared by Node tests and the offline guest page.
// Reports contain names and fingerprints, never file contents or full paths.
export function validateSavedBaseline(value) {
  if (!value || value.format !== 'DD84_SAVED_FILES_V1' || value.phase !== 'baseline' ||
      value.allFilesRead !== true || !Array.isArray(value.files) ||
      value.files.length < 1 || value.files.length > 16) throw new Error('Invalid saved-file baseline');
  const seen = new Set();
  let total = 0;
  const files = value.files.map(file => {
    if (!file || typeof file.name !== 'string' || file.name.length > 240 ||
        !/\.(json|csv)$/i.test(file.name) || /[\\/\x00-\x1f\x7f]/.test(file.name) ||
        !Number.isSafeInteger(file.bytes) || file.bytes < 1 || file.bytes > 33554432 ||
        !/^[a-f0-9]{64}$/.test(file.sha256) || seen.has(file.name.toLowerCase()))
      throw new Error('Invalid saved-file baseline');
    seen.add(file.name.toLowerCase()); total += file.bytes;
    return {name: file.name, bytes: file.bytes, sha256: file.sha256};
  });
  if (total > 134217728) throw new Error('Invalid saved-file baseline');
  return {format: 'DD84_SAVED_FILES_V1', phase: 'baseline', allFilesRead: true, files};
}

export async function savedFileDigest(bytes, digest) {
  const result = new Uint8Array(await digest(bytes));
  if (result.byteLength !== 32) throw new Error('Invalid SHA-256 digest');
  return Array.from(result, byte => byte.toString(16).padStart(2, '0')).join('');
}

export async function checkSavedFiles(selected, digest, baseline = null) {
  const files = Array.from(selected), seen = new Set();
  if (files.length < 1 || files.length > 16) throw new Error('Select 1 to 16 JSON or CSV files');
  let total = 0;
  for (const file of files) {
    if (!file || typeof file.name !== 'string' || file.name.length > 240 ||
        !/\.(json|csv)$/i.test(file.name) || /[\\/\x00-\x1f\x7f]/.test(file.name) ||
        !Number.isSafeInteger(file.size) || file.size < 1 || file.size > 33554432 ||
        seen.has(file.name.toLowerCase())) throw new Error('Invalid, oversized or duplicate file selection');
    seen.add(file.name.toLowerCase()); total += file.size;
  }
  if (total > 134217728) throw new Error('Selected files exceed 128 MiB');
  const expected = baseline === null ? null : validateSavedBaseline(baseline);
  const rows = [];
  for (const file of files) {
    const row = {name: file.name, bytes: file.size};
    try {
      const bytes = await file.arrayBuffer();
      if (bytes.byteLength !== file.size) throw new Error('File size changed');
      row.sha256 = await savedFileDigest(bytes, digest);
      row.status = 'recorded';
    } catch { row.status = 'read-or-hash-failed'; }
    rows.push(row);
  }
  const report = {
    format: 'DD84_SAVED_FILES_V1', phase: expected ? 'comparison' : 'baseline',
    observedAt: new Date().toISOString(),
    scope: 'Selected file bytes only. A baseline records fingerprints, not correctness. A comparison checks unchanged bytes, not calibration validity, publisher identity or release approval. The computer clock may be inaccurate.',
    allFilesRead: rows.every(row => row.status === 'recorded'), files: rows
  };
  if (expected) {
    for (const row of rows) {
      const before = expected.files.find(file => file.name === row.name);
      if (!before) row.status = 'unexpected-file';
      else {
        row.expectedBytes = before.bytes; row.expectedSha256 = before.sha256;
        if (row.status === 'recorded') row.status = row.bytes === before.bytes && row.sha256 === before.sha256 ? 'unchanged' : 'changed';
      }
    }
    for (const before of expected.files) if (!rows.some(row => row.name === before.name))
      rows.push({name: before.name, expectedBytes: before.bytes, expectedSha256: before.sha256, status: 'missing'});
    report.allFilesUnchanged = rows.length === expected.files.length && rows.every(row => row.status === 'unchanged');
  }
  return report;
}
