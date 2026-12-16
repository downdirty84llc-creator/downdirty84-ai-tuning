// node scripts/test-native-accessibility.mjs <Studio.exe> [source-app-directory]
// A keyboard and layout smoke test, not screen-reader or full WCAG certification.
// Only the packaged mode verifies a release. The optional source mode uses electron.exe.
// DD84_TEST_SCALE optionally simulates a display scale in Electron only.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {_electron} from 'playwright';

assert.equal(process.platform, 'win32', 'Requires Windows');
assert(process.argv[2], 'Supply the packaged DD84 executable path');
const exe = path.resolve(process.argv[2]);
const source = process.argv[3] && path.resolve(process.argv[3]);
const scale = process.env.DD84_TEST_SCALE;
if (scale) assert(['1', '1.25', '1.5', '1.75', '2'].includes(scale), 'Unexpected test scale');
const output = await fs.mkdtemp(path.join(process.env.DD84_NATIVE_OUTPUT || os.tmpdir(), 'dd84-accessibility-'));
const profile = path.join(output, 'profile');
await fs.mkdir(profile);
const asarHash = source ? null : createHash('sha256')
  .update(await fs.readFile(path.join(path.dirname(exe), 'resources/app.asar'))).digest('hex');
const env = {...process.env, PATH: path.join(process.env.SystemRoot, 'System32')};
for (const key of ['ELECTRON_RUN_AS_NODE','NODE_OPTIONS','NODE_PATH']) delete env[key];
const proof = {exe, source, asarHash, profile, simulatedScale:scale ? Number(scale) : null,
  dprChecks:[], runs: [], failures: [], errors: [], clipped: []};
const captures = new Set();
let app, page, current;

// Only read the current position. Never call focus(), scrollIntoView() or click()
// to rescue an unreachable control. Hit testing catches sticky bars hiding focus.
async function inspect(selector) {
  return page.evaluate(selector => {
    const el = document.activeElement;
    const r = el.getBoundingClientRect();
    const rect = [r.left, r.top, r.width, r.height].map(Math.round);
    const name = el.id || [el.tagName, el.dataset.page || el.innerText?.slice(0,35)].join(' ');
    const style = getComputedStyle(el);
    const outline = el.matches(':focus-visible') && parseFloat(style.outlineWidth) > 0;
    const x = Math.max(0, r.left), y = Math.max(0, r.top);
    const width = Math.min(document.documentElement.clientWidth, r.right) - x;
    const height = Math.min(document.documentElement.clientHeight, r.bottom) - y;
    const visible = width > 1 && height > 1 && [.5, .15, .85].some(v =>
      [.5, .15, .85].some(u => el.contains(document.elementFromPoint(x + width*u, y + height*v))));
    const hit = document.elementFromPoint(r.left + r.width/2, r.top + r.height/2);
    const centered = el.contains(hit);
    const {clientWidth, clientHeight} = document.documentElement;
    const clipped = !centered && r.height <= clientHeight && r.width <= clientWidth;
    const blocker = hit?.closest('[id]')?.id || hit?.tagName || 'viewport edge';
    const matches = el.matches(selector);
    return {name, rect, visible, clipped, blocker, viewport:[clientWidth,clientHeight], outline, matches, body: el === document.body,
      hidden: !!el.closest('[hidden]'), scrollY: Math.round(scrollY)};
  }, selector);
}

async function settle() {
  await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(() => done()))));
}

// Capture the real viewport. Playwright's CSS clip rect can cut off the
// bottom and right of a zoomed Electron window on a HiDPI desktop.
async function screenshot(filename) {
  const png = await app.evaluate(async ({BrowserWindow}) =>
    (await BrowserWindow.getAllWindows()[0].webContents.capturePage()).toPNG().toString('base64'));
  await fs.writeFile(path.join(output,filename), Buffer.from(png,'base64'));
}

async function verifyFocus(selector, key) {
  let control = await inspect(selector);
  if (!control.visible || !control.outline || control.clipped) {
    await settle();
    control = await inspect(selector);
  }
  if (!control.body) {
    current.steps.push([key, control.name]);
    if (!control.visible || !control.outline || control.hidden) {
      proof.failures.push({case: current.id, key, ...control});
    } else if (control.clipped) {
      // Report partial clipping separately. Oversized scroll regions only need
      // part of their focus indicator visible, not their geometric center.
      const detail = {case: current.id, key, ...control};
      if (!captures.has(control.name) && captures.size < 8) {
        captures.add(control.name);
        detail.screenshot = 'clipped-' + captures.size + '.png';
        await screenshot(detail.screenshot);
      }
      proof.clipped.push(detail);
    }
  }
  return control.matches;
}

async function reach(selector, backward = false) {
  const key = backward ? 'Shift+Tab' : 'Tab';
  for (let i=0; i<60; i++) {
    await page.keyboard.press(key);
    if (await verifyFocus(selector, key)) return;
  }
  throw Error(`Could not reach ${selector} with ${key} in ${current.id}`);
}

async function activate(selector) {
  await page.keyboard.press('Enter');
  await settle();
  assert(await verifyFocus(selector, 'Enter'), `Expected ${selector} after Enter in ${current.id}`);
}

async function checkLayout() {
  const layout = await page.evaluate(() => {
    const {clientWidth, clientHeight, scrollWidth} = document.documentElement;
    const overflow = scrollWidth > clientWidth + 1;
    const offenders = overflow ? [...document.querySelectorAll('main *')].filter(el =>
      el.getBoundingClientRect().right + scrollX > clientWidth + 1 && !el.closest('.scroll'))
      .map(el => el.id || el.tagName).slice(0,10) : [];
    return {clientWidth, clientHeight, scrollWidth, overflow, offenders};
  });
  current.layouts.push(layout);
  if (layout.overflow) proof.failures.push({case: current.id, ...layout});
}

const paths = {
  home: ['.welcome-actions [data-page="projects"]', '.welcome-actions [data-page="help"]'],
  projects: ['#new', '#open'],
  logs: ['#log-open', '#log-tune', '#log-association'],
  comparisons: ['#pair-vehicle', '#pair-build', '#original-file', '#final-file'],
  learning: ['#learning-vehicle', '#learning-displacement', '#learning-cam'],
  troubleshoot: ['#trouble-open', '#trouble-issue', '#trouble-vehicle'],
  device: ['#board-refresh', '#board-port', '#vehicle-year', '#vehicle-model'],
  help: ['.scroll', '[data-page="projects"]', '[data-target="import-title"]', 'summary']
};
const notes = {logs:'#log-association', comparisons:'#pair-build', learning:'#learning-cam',
  troubleshoot:'#trouble-vehicle', device:'#vehicle-model'};

async function visit(workspace, label, first) {
  current = {id:`${label}/${workspace}`, steps:[], layouts:[]};
  proof.runs.push(current);
  const nav = `#workspace-navigation [data-page="${workspace}"]`;
  await reach(nav, !first);
  const panel = `[data-workspace="${workspace}"]`;
  await activate(`${panel} :is(h1,h2)`);
  assert.deepEqual(await page.locator('[data-workspace]:visible').evaluateAll(els =>
    els.map(el => el.dataset.workspace)), [workspace]);
  assert.deepEqual(await page.locator('#workspace-navigation [aria-current=page]').evaluateAll(els =>
    els.map(el => el.dataset.page)), [workspace]);
  await checkLayout();
  for (const target of paths[workspace]) await reach(`${panel} ${target}`);
  if (workspace === 'projects') {
    // Create the sample only once. Later visits use the sidebar's Edit shortcut
    // to return to the same draft, avoiding any discard or file dialogs.
    const loaded = await page.locator('#name').isVisible();
    await reach(loaded ? '#project-navigation [data-workspace-target="edit-title"]' : '#new', true);
    await activate('#edit-title');
    await checkLayout();
    await reach('#name');
    await reach('#parameter-search');
    await reach('#parameter-table input');
    const firstCell = page.locator('#parameter-table input').first();
    const value = await firstCell.inputValue() === '12' ? '11' : '12';
    await page.keyboard.press('Control+a');
    await page.keyboard.type(value);
    await page.keyboard.press('Tab');
    assert(await verifyFocus('#parameter-table tr:nth-child(2) input', 'Tab'));
    assert.equal(await firstCell.inputValue(), value);
    assert.equal(await page.locator('#parameter-table tbody tr').first().locator('td').nth(1).innerText(), '10');
    current.sampleEdit = {original:'10', working:value};
    await page.keyboard.press('Shift+Tab');
    assert(await verifyFocus('#parameter-table tr:first-child input', 'Shift+Tab'));
    await reach('#undo');
    await reach('#note');
    await reach('#save');
    await reach('#backup');
    await reach('#export');
    await checkLayout();
  } else if (workspace === 'help') {
    for (const open of [true, false]) {
      await page.keyboard.press('Space');
      assert.equal(await page.evaluate(() => document.activeElement.closest('details').open), open);
    }
  } else if (notes[workspace]) {
    if (workspace === 'comparisons') await reach('#pair-build', true);
    const value = 'Synthetic ' + label;
    await page.keyboard.press('Control+a');
    await page.keyboard.type(value);
    assert.equal(await page.locator(notes[workspace]).inputValue(), value);
    current.typed = notes[workspace];
  }
}

try {
  console.log('Evidence directory', output);
  const args = ['--user-data-dir=' + profile];
  if (scale) args.push('--force-device-scale-factor=' + scale);
  if (source) args.push(source);
  app = await _electron.launch({executablePath:exe, args, env, timeout:30000});
  page = await app.firstWindow();
  page.on('pageerror', error => proof.errors.push(error.message));
  proof.host = await app.evaluate(({app, BrowserWindow, screen}) => ({
    version:app.getVersion(), scale:screen.getPrimaryDisplay().scaleFactor, userData:app.getPath('userData'),
    storage:BrowserWindow.getAllWindows()[0].webContents.session.getStoragePath()
  }));
  for (const dir of [proof.host.userData, proof.host.storage])
    assert.equal(path.resolve(dir).toLowerCase(), profile.toLowerCase());
  await page.locator('#project-recovery').waitFor();
  const baseDpr = await page.evaluate(() => window.devicePixelRatio);
  if (scale) assert.equal(baseDpr, Number(scale), 'Requested scale was not applied');
  for (const [width, height] of [[1280,900],[700,550]]) {
    const size = await app.evaluate(({BrowserWindow}, [w,h]) => {
      const win = BrowserWindow.getAllWindows()[0];
      win.setSize(w,h);
      return win.getSize();
    }, [width,height]);
    // Windows rounds the non-client frame at fractional scale. The requested
    // 700x550 minimum measures 700x552 at 125% and 703x552 at 175%. Keep the
    // actual size in each case and test visibility in the real client area.
    const tolerance = !Number.isInteger(baseDpr) ? 3 : 1;
    assert(Math.abs(size[0]-width) <= tolerance && Math.abs(size[1]-height) <= tolerance,
      'Unexpected window size '+size);
    for (const zoom of [100,125,150,175,200]) {
      await page.keyboard.press(zoom === 100 ? 'Control+0' : 'Control+Equal');
      await settle();
      assert.equal(await page.locator('#view-size').inputValue(), String(zoom));
      assert.equal(await app.evaluate(({BrowserWindow}) =>
        Math.round(BrowserWindow.getAllWindows()[0].webContents.getZoomFactor()*100)), zoom);
      const dpr = await page.evaluate(() => window.devicePixelRatio);
      proof.dprChecks.push({size, zoom, dpr});
      assert(Math.abs(dpr - baseDpr * zoom / 100) < 0.01, 'Unexpected zoomed device scale ' + dpr);
      const label = `${size.join('x')}@${zoom}`;
      for (const workspace of Object.keys(paths)) await visit(workspace, label, !current);
      console.log(label, 'completed, cumulative focus/layout failures', proof.failures.length + proof.clipped.length);
    }
  }
  assert.deepEqual(proof.errors, []);
  assert.equal(proof.failures.length, 0, 'Focus or layout failures. Inspect the JSON evidence.');
  assert.equal(proof.clipped.length, 0, 'Focused centers obscured. Inspect the JSON evidence and screenshots.');
  proof.passed = true;
} catch (error) {
  proof.passed = false;
  proof.error = String(error.stack || error);
  if (page && !proof.clipped.length) await screenshot('last-state.png').catch(()=>{});
  throw error;
} finally {
  if (app) await app.evaluate(({app}) => app.exit(0)).catch(()=>{});
  proof.checkedAt = new Date().toISOString();
  proof.focusObservations = proof.runs.reduce((count,run) => count + run.steps.length, 0);
  console.log(proof.runs.length, 'cases,', proof.focusObservations, 'focus observations,', proof.clipped.length, 'centers obscured');
  await fs.writeFile(path.join(output,'accessibility.json'), JSON.stringify(proof,null,2));
}
