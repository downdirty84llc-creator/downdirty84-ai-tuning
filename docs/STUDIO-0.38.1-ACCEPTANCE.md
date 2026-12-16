# Studio 0.38.1 preview evidence

Updated December 3, 2026. This unsigned preview scopes the first GM target to a
reported 2020 Silverado 1500 LT 5.3L, engine and transmission. Its factory
configuration remains a candidate pending actual controller identification.
See [target scope and sources](GM-2020-SILVERADO-53-TARGET.md).

## Exact artifacts

- Application source: `d3d1191ad65abadf881e8582ae45512688908c3b`; clean source tree at packaging.
- Runtime ASAR SHA-256: `073f115c57a9c8b46d07a098dd762bd4d85bf03b0c4d708f1b2fed5442bde4f0`.
- `DD84-Calibration-Studio-0.38.1-Windows-x64-preview.zip`: 154,945,627 bytes; SHA-256 `571a64f768bd37b723a93ee3f3dc936ba17c45c5e46b59954fc202a370da5875`.
- `DD84-Calibration-Studio-0.38.1-Windows-x64-preview-Setup.exe`: 110,933,612 bytes; SHA-256 `a887671b167e00d8006ef28d194da6cbcc7476c1f2f94f16f0967df5ec4db4db`.
- Local evidence: `products/dd84-desktop/dist/release-0.38.1/package-verification.json` and `products/dd84-desktop/dist/installer-0.38.1/distribution-manifest.json`.

## Executed checks

- **282/282 Studio tests passed**, including transmission import compatibility,
  controller conflicts, separate module starters and unavailable vehicle access
  across all controller/platform/module/transmission combinations.
- **73/73 workspace checks passed** in installed Edge, including starter Keep/Replace,
  transmission persistence, module-specific save filename and updated provider
  guidance. The invalid-import test now waits for asynchronous file parsing before
  asserting the displayed result; the initial run exposed that test timing race.
- **77 packaged application files matched** the source allowlist. Packaged
  project/case save/reopen and source recalculation passed. Native serial binding
  loaded without accessing hardware.
- **7/7 payload/signing tests passed**, including rejection of the actual unsigned
  executable by signed-release verification.
- Installer and ZIP builds completed; original/staged application bytes matched.
- **Interactive upgrade from 0.37.1 completed** in the isolated Windows guest.
  The exact host-verified Setup was mounted on a read-only DVD, installed for
  `DD84Test`, and displayed its completion page. Launching Studio through Windows
  Start displayed the green DD84 home with **PREVIEW 0.38.1**. This did not require
  Node, Git, Python or Guest Additions in the guest. Guest-side artifact hashes,
  signed-download reputation and full workspace acceptance remain unverified.
- **Pre-upgrade project values survived.** The native picker reopened the
  synthetic `Documents/DD84-project.json` saved with 0.37.1. In `SIM-ECM-01`,
  the 2000 Hz MAF row showed original 10 g/s, working 12 g/s and +2 (20.00%).
  Visible 3000/4000/5000 Hz rows remained 25/50/90 g/s without changes.
- **Native ECM intake save/reopen passed.** The synthetic engine starter
  retained 2020, Chevrolet Silverado 1500, 5.3L and ECM. Transmission, security
  platform and controller family stayed Not identified. Closing dirty work
  prompted; Keep editing retained it. Canceling the native save explicitly
  reported no write. Retry saved `Documents/DD84-vehicle-intake-ECM.json` and
  reported verified contents. Native reopen recalculated routes, retained the
  reported fields and unknown identities, and did not claim vehicle access.
- **Native TCM intake save/reopen passed in the portable copy.** Starting a
  transmission intake used the separate `DD84-vehicle-intake-TCM` save name.
  A repeated starter request prompted before replacing unsaved work; Keep
  current intake retained the current record. The native picker saved
  `Documents/DD84-vehicle-intake-TCM.json` beside the retained ECM record.
  Reopening it recalculated routes and retained 2020, Chevrolet Silverado 1500,
  5.3L and Transmission controller (TCM), while transmission, security platform
  and controller family stayed Not identified. These are synthetic UI tests;
  neither intake identifies a real installed controller.
- **Review note protection/export passed.** The synthetic note `vm test`
  survived Keep editing after the native unsaved-close prompt. Export saved
  `Documents/DD84-review-draft.json` and reported verified contents. Studio then
  closed normally. Independent review-file inspection and output hashes remain
  pending; an application verification message is not an external hash check.
- **Same-version per-user reinstall passed.** Exact 0.38.1 Setup completed;
  the Start shortcut launched PREVIEW 0.38.1. The saved project reopened and its
  review retained one change, MAF 2000 Hz 10 to 12 g/s, with originals preserved.
- **Normal Windows removal preserved saved files.** Settings removal completed
  and Studio disappeared from Installed apps (31 to 30 entries). Explorer still
  listed the project, review draft and ECM intake in Documents. Start shortcut
  removal remains to verify.
- **Portable extraction and launch after uninstall passed.** Windows Extract All
  unpacked the exact ZIP to a new guest folder, `Downloads/New folder`, with all
  companion files. Launching its executable displayed the green DD84 home and
  PREVIEW 0.38.1. Native project reopening retained the MAF 2000 Hz 10 to 12 g/s
  difference, one changed value and preserved originals. The retained ECM intake
  also reopened with its vehicle description, engine/module and unknown
  transmission/platform preserved. This is an after-uninstall test; it does not
  establish an independent portable first launch from the pre-Studio baseline.
- **Guest OS directly verified:** Settings > System > About showed Windows 11
  Enterprise Evaluation 26H2, build 26300.9974, x64. Settings Home showed No
  internet; update completion and download reputation remain unverified.
  No developer tools, Guest Additions, physical interfaces or customer data were
  used. Local observations are in `guest-acceptance-0.38.1.json` beside the VM
  preparation record. Host Setup, ZIP and ASAR hashes were rechecked and matched.

## Not qualified by this evidence

Independent portable first launch, full workspace and keyboard coverage,
Windows-scale checks and complete clean-VM acceptance remain pending. The
older 0.37.1 VM sample checks remain separate.
No remote CI pass, publisher
signature, stable public distribution, physical CAN qualification, controller
unlock, native tune writing or vehicle flashing is established here.

Both module starters retain unknown installed identity and platform. The T93/T87A
provider references describe that provider's current process, not DD84 capability.
All actual DD84 vehicle access remains unavailable.
