# Studio 0.38.1 preview evidence

Recorded December 2, 2026. This unsigned preview scopes the first GM target to a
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
- The native Open picker found the synthetic `Documents/DD84-project.json`
  saved with 0.37.1. Studio 0.38.1 reported it opened and displayed the loaded
  `SIM-ECM-01` sample. The individual working/original values have **not** yet
  been rechecked after this upgrade. Mouse testing stopped when concurrent owner
  input was detected; the open project remains in the guest. Local observations
  are retained in `guest-acceptance-0.38.1.json` beside the VM preparation record.

## Not qualified by this evidence

Independent portable first launch, native intake dialogs and complete clean-VM
acceptance remain pending. The older 0.37.1 VM sample checks remain separate.
No remote CI pass, publisher
signature, stable public distribution, physical CAN qualification, controller
unlock, native tune writing or vehicle flashing is established here.

Both module starters retain unknown installed identity and platform. The T93/T87A
provider references describe that provider's current process, not DD84 capability.
All actual DD84 vehicle access remains unavailable.
