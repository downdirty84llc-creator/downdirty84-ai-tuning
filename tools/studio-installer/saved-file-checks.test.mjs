import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash, webcrypto} from 'node:crypto';
import {mkdtemp, readFile, writeFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, dirname, basename, resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Script} from 'node:vm';
import {checkSavedFiles, validateSavedBaseline} from './saved-file-checks.mjs';
import {prepareSavedFileChecker} from './prepare-saved-file-checker.mjs';

const digest = bytes => webcrypto.subtle.digest('SHA-256', bytes);
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const selection = () => [new File(['{"value":12}\n'], 'project.json'), new File(['time,rpm\n0,850\n'], 'log.csv')];

test('baseline records exact bytes without claiming correctness or leaking contents', async () => {
  const report = await checkSavedFiles(selection(), digest);
  assert.equal(report.allFilesRead, true);
  assert.equal(report.phase, 'baseline');
  assert.equal(report.allFilesUnchanged, undefined);
  assert.equal(report.files[0].sha256, hash('{"value":12}\n'));
  assert.match(report.scope, /not correctness/);
  assert(!JSON.stringify(report).includes('"value"'));
  assert.equal(validateSavedBaseline(report).files.length, 2);
});

test('unchanged bytes compare successfully but same-length changes fail', async () => {
  const baseline = await checkSavedFiles(selection(), digest);
  assert.equal((await checkSavedFiles(selection(), digest, baseline)).allFilesUnchanged, true);
  const changed = await checkSavedFiles([new File(['{"value":13}\n'], 'project.json'), selection()[1]], digest, baseline);
  assert.equal(changed.allFilesUnchanged, false);
  assert.equal(changed.files[0].status, 'changed');
  assert.equal(changed.files[1].status, 'unchanged');
  assert.equal(changed.files[0].expectedSha256, baseline.files[0].sha256);
});

test('missing, unexpected and renamed files cannot compare successfully', async () => {
  const baseline = await checkSavedFiles(selection(), digest);
  for (const files of [[selection()[0]], [...selection(), new File(['x'], 'extra.json')],
    [new File(['{"value":12}\n'], 'Project.json'), selection()[1]]]) {
    assert.equal((await checkSavedFiles(files, digest, baseline)).allFilesUnchanged, false);
  }
});

test('duplicates, paths, invalid extensions and excessive sizes are rejected before reading', async () => {
  const fake = (name, size) => ({name, size, arrayBuffer() { throw new Error('must not read'); }});
  for (const files of [[], Array(17).fill(selection()[0]), [...selection(), selection()[0]],
    [fake('Project.json', 1), fake('project.json', 1)], [fake('../project.json', 1)],
    [fake('C:\\project.json', 1)], [fake('bad\n.json', 1)], [fake('tune.hpt', 1)],
    [fake('empty.json', 0)], [fake('large.csv', 33554433)],
    Array.from({length: 5}, (_, i) => fake(i + '.csv', 33554432))])
    await assert.rejects(checkSavedFiles(files, digest));
});

test('read failures, size races and invalid digest results cannot produce a baseline or match', async () => {
  const baseline = await checkSavedFiles(selection(), digest);
  const unreadable = {name: 'project.json', size: 13, arrayBuffer() { throw new Error('read failed'); }};
  for (const bad of [unreadable, {...unreadable, arrayBuffer: async () => new ArrayBuffer(1)}]) {
    const report = await checkSavedFiles([bad, selection()[1]], digest);
    assert.equal(report.allFilesRead, false);
    assert.throws(() => validateSavedBaseline(report));
    assert.equal((await checkSavedFiles([bad, selection()[1]], digest, baseline)).allFilesUnchanged, false);
  }
  for (const broken of [async () => { throw new Error('digest'); }, async () => new ArrayBuffer(0), async () => new ArrayBuffer(31)]) {
    const report = await checkSavedFiles(selection(), broken, baseline);
    assert.equal(report.allFilesRead, false); assert.equal(report.allFilesUnchanged, false);
  }
});

test('malformed and partial baselines are refused instead of creating a fresh baseline', async () => {
  const baseline = await checkSavedFiles(selection(), digest);
  for (const value of [{}, {...baseline, phase: 'comparison'}, {...baseline, allFilesRead: false},
    {...baseline, files: []}, {...baseline, files: [baseline.files[0], baseline.files[0]]},
    {...baseline, files: [{...baseline.files[0], sha256: 'x'}]},
    {...baseline, files: [{...baseline.files[0], bytes: 33554433}]}]) {
    assert.throws(() => validateSavedBaseline(value));
    await assert.rejects(checkSavedFiles(selection(), digest, value));
  }
});

async function temporary(run) {
  const dir = await mkdtemp(join(tmpdir(), 'dd84-saved-checker-'));
  try { await run(dir); } finally {
    assert.equal(dirname(resolve(dir)), resolve(tmpdir()));
    assert(basename(dir).startsWith('dd84-saved-checker-'));
    await rm(dir, {recursive: true, force: true});
  }
}

test('generated page pins an offline script and refuses overwrite', () => temporary(async dir => {
  const out = join(dir, 'checker.html');
  const result = await prepareSavedFileChecker(out), html = await readFile(out, 'utf8');
  assert.equal(result.checkerSha256, hash(html));
  const script = html.match(/<script>([\s\S]*)<\/script>/)[1];
  new Script(script);
  assert(html.includes("script-src 'sha256-" + createHash('sha256').update(script).digest('base64') + "'"));
  assert(html.includes("connect-src 'none'"));
  assert(!html.includes('src="http'));
  await assert.rejects(prepareSavedFileChecker(out), {code: 'EEXIST'});
}));

test('actual serialized page clears stale success and rejects invalid baseline selection', () => temporary(async dir => {
  const out = join(dir, 'checker.html'); await prepareSavedFileChecker(out);
  const html = await readFile(out, 'utf8'), elements = {};
  for (const id of ['files', 'baseline', 'run', 'save', 'status', 'results'])
    elements[id] = {files: [], disabled: false, textContent: '', handlers: {}, addEventListener(name, fn) { this.handlers[name] = fn; }};
  new Script(html.match(/<script>([\s\S]*)<\/script>/)[1]).runInNewContext({
    document: {getElementById: id => elements[id]}, crypto: webcrypto, TextDecoder
  });
  elements.files.files = selection(); await elements.run.handlers.click();
  assert.equal(elements.save.disabled, false);
  assert.match(elements.status.textContent, /Fingerprints recorded/);
  const baseline = elements.results.textContent;
  elements.baseline.files = [new File([baseline], 'baseline.json')];
  elements.baseline.handlers.change(); assert.equal(elements.save.disabled, true);
  assert.equal(elements.results.textContent, '');
  await elements.run.handlers.click();
  assert.equal(JSON.parse(elements.results.textContent).allFilesUnchanged, true);
  assert.equal(JSON.parse(elements.results.textContent).baselineReportSha256, hash(baseline));
  elements.baseline.files = [new File(['{}'], 'invalid.json')];
  elements.baseline.handlers.change(); await elements.run.handlers.click();
  assert.equal(elements.save.disabled, true); assert.equal(elements.results.textContent, '');
  assert.match(elements.status.textContent, /Invalid baseline/);
  assert.equal(elements.files.disabled, false); assert.equal(elements.run.disabled, false);
}));

test('Windows CRLF sources generate a browser-valid CSP script', () => temporary(async dir => {
  for (const name of ['saved-file-checks.mjs', 'prepare-saved-file-checker.mjs']) {
    const source = await readFile(new URL(name, import.meta.url), 'utf8');
    await writeFile(join(dir, name), source.replace(/\r\n?/g, '\n').replaceAll('\n', '\r\n'));
  }
  const module = await import(pathToFileURL(join(dir, 'prepare-saved-file-checker.mjs')).href);
  const out = join(dir, 'windows.html'); await module.prepareSavedFileChecker(out);
  const html = await readFile(out, 'utf8'), script = html.match(/<script>([\s\S]*)<\/script>/)[1];
  assert(!script.includes('\r'));
  assert(html.includes("script-src 'sha256-" + createHash('sha256').update(script).digest('base64') + "'"));
}));

test('page exports the computed report and locks inputs while file bytes are pending', () => temporary(async dir => {
  const out = join(dir, 'checker.html'); await prepareSavedFileChecker(out);
  const html = await readFile(out, 'utf8'), elements = {}, downloads = [];
  for (const id of ['files', 'baseline', 'run', 'save', 'status', 'results'])
    elements[id] = {files: [], disabled: false, textContent: '', handlers: {}, addEventListener(name, fn) { this.handlers[name] = fn; }};
  let exported, revoked, releaseBytes;
  const anchor = {click() { downloads.push({href: this.href, name: this.download}); }, remove() { this.removed = true; }};
  new Script(html.match(/<script>([\s\S]*)<\/script>/)[1]).runInNewContext({
    document: {getElementById: id => elements[id], createElement(tag) { assert.equal(tag, 'a'); return anchor; },
      body: {append(node) { assert.equal(node, anchor); }}},
    crypto: webcrypto, TextDecoder, Blob,
    URL: {createObjectURL(blob) { exported = blob; return 'blob:synthetic-report'; }, revokeObjectURL(url) { revoked = url; }},
    setTimeout(callback, delay) { assert.equal(delay, 60000); callback(); }
  });
  const source = selection()[0];
  elements.files.files = [{name: source.name, size: source.size,
    arrayBuffer: () => new Promise(resolve => { releaseBytes = resolve; })}];
  const checking = elements.run.handlers.click();
  assert.equal(elements.files.disabled, true);
  assert.equal(elements.baseline.disabled, true);
  assert.equal(elements.run.disabled, true);
  assert.equal(elements.save.disabled, true);
  releaseBytes(await source.arrayBuffer()); await checking;
  assert.equal(elements.files.disabled, false); assert.equal(elements.baseline.disabled, false);
  elements.save.handlers.click();
  assert.deepEqual(downloads, [{href: 'blob:synthetic-report', name: 'DD84-saved-files-baseline.json'}]);
  assert.equal(await exported.text(), elements.results.textContent + '\n');
  assert.equal(exported.type, 'application/json');
  assert.equal(anchor.removed, true); assert.equal(revoked, 'blob:synthetic-report');
  elements.files.handlers.change(); elements.save.handlers.click();
  assert.equal(downloads.length, 1, 'a cleared result cannot download the old report');
}));
