# Studio 0.38.2 preview evidence

Updated December 7, 2026. This is an unsigned Windows preview, not a final
customer release. It retains the Silverado ECM/TCM intake and existing local
workflows while refreshing affected frontend and Windows packaging dependencies.

## Exact local artifacts

- Application source: `36d4a8a344e334431ee1757a50cddb6c890b4a87`; clean source tree at packaging.
- Runtime ASAR SHA-256: `57a1e67df62a564567bc64eea810cb631ea2f5ed3aad323b3736830704e1b5ac`.
- `DD84-Calibration-Studio-0.38.2-Windows-x64-preview.zip`: 154,945,613 bytes; SHA-256 `9325adced48f6bd887c9518bf8f4774d8e9f04263975fa77cdd2b22950e08557`.
- `DD84-Calibration-Studio-0.38.2-Windows-x64-preview-Setup.exe`: 110,931,430 bytes; SHA-256 `580aa41b6fa13c44014bb3e11b30b7995d4ee02aa16d155b6dbf77a406f6d5d1`.
- Package proof: `products/dd84-desktop/dist/release-0.38.2/package-verification.json`.
- Distribution proof: `products/dd84-desktop/dist/installer-0.38.2/distribution-manifest.json`.

These hashes identify the local candidate. Independently built GitHub artifacts
must be verified against their own manifests; a shared version is not byte parity.
The earlier 0.38.1 artifacts were preserved in their separate output folders.

## Dependency repair and automated checks

The previous PR head failed its browser production and desktop dependency audits.
The frontend lock now resolves React Router 7.18.7. Studio uses ASAR 4.3.4,
glob 14.0.8 and minimatch 11.0.10; both Windows tool trees resolve cross-spawn
7.1.2. The isolated installer uses ASAR 4.3.4 and tar 8.1.4. Its `.npmrc` omits
peer-only targets, including unused Squirrel and its legacy installer tree.
`npm ci` and `npm audit` use the same scope. Squirrel is absent from the actual
installed tree; the NSIS and ZIP builds are exercised below. No audit severity
threshold was relaxed. Node 22 CI independently exercised the newer build tools.

- All three local dependency audits reported **zero vulnerabilities** on this date.
- **282/282 Studio tests passed**, including actual ASAR traversal, unpacking,
  link/path handling and byte-preservation compatibility tests.
- Frontend production build and **73/73 workspace checks** passed in Edge.
- **9/9 checkout checks**, capture UI checks and **8/8 audit-reporter tests** passed.
- **7/7 payload/signing tests passed**, including rejection of this actual unsigned
  executable by signed-release verification. Authenticode reports `NotSigned`.
- **77 packaged application files matched** the source allowlist. Packaged save,
  reopen, source recalculation and native serial binding load passed without
  accessing physical hardware.
- Packaged native tests passed: isolated profile, single instance, abrupt-exit
  recovery, project/review byte comparisons, measured cases, source rejection,
  logs/segments, readable drafts, learning evidence and software bench rehearsal.
  App zoom 100/125/150/200 percent and the minimum window passed without page errors.
- Dedicated native learning tests passed, including canceled/failed/in-flight saves,
  unsaved comparison notes, source rechecks, setup/sensor restoration and preserved
  distinctions between missing values, zero and duplicate readings.
- Installer and ZIP builds passed with original/staged byte parity. Lifecycle tests
  verified **86 files** in the ZIP and installed payload, branded Start shortcut
  creation/target/removal, installed native workflows, same-version reinstall,
  refusal to install/uninstall over a running unsaved editor, downgrade refusal,
  rejection of the delete-app-data switch and preservation of unknown saved files.

The local capture-review test initially could not run because `cc` was absent.
It passed in the Linux CI environment. The initially absent Playwright test
browser was installed and the affected checkout/capture checks rerun successfully.

Both remote workflows passed on source commit `36d4a8a`:

- [CI run 147](https://github.com/downdirty84llc-creator/downdirty84-ai-tuning/actions/runs/47862921400): frontend, backend typecheck/unit/migrations/e2e, payment concurrency, Link API/simulator/firmware/adapter checks, audits and guardrails.
- [Windows run 70](https://github.com/downdirty84llc-creator/downdirty84-ai-tuning/actions/runs/47862921499): tests, audits, package verification, native workflows, NSIS/ZIP builds, installer lifecycle and artifact upload.

Local logs and native proof JSON are under the workspace parent
`outputs/studio-release-2026-12-07/`. These automated tests use synthetic data and
controlled native save destinations. They do not replace manual dialog or clean
guest acceptance.

## Observed Windows guest checks

The existing isolated Windows guest was restored to view. The previous portable
Studio process closed normally. Host hashes of the new Setup and ZIP were verified
before mounting the read-only `DD84_STUDIO_0382` DVD; guest-side hashes remain open.

- The branded 0.38.2 installer completed for the existing `DD84Test` account.
- Its new Start menu shortcut launched the green DD84 home showing **PREVIEW 0.38.2**.
- The native picker reopened the retained `Documents/DD84-project.json` from the
  earlier preview. Review showed one change, MAF frequency 2000 Hz **10 to 12 g/s**,
  with originals preserved and simulation-only status.
- Before installation, Notepad independently displayed the retained older
  `DD84-review-draft.json`: `DD84_STUDIO_REVIEW_V2`, `SIMULATION_ONLY`,
  `LOCAL_DRAFT_NOT_RELEASED`, `SIM-ECM-01`, the `vm test` note and MAF index 0,
  coordinate 2000, before 10, after 12, unit g/s. This is visual inspection of those
  fields, not a complete file/hash validation and not a new 0.38.2 export test.

No developer tools, Guest Additions, customer files or vehicle interface were
introduced into the guest. This installation used the existing test environment
after earlier version removal; it was not an independent clean-baseline install.
The guest clock differs from the client date, so observations use December 7,
2026 and do not treat guest timestamps as reliable chronology.

## Remaining release gates

Full clean-guest workflow, keyboard and Windows-scale coverage; independent
portable first launch from the pre-Studio baseline; guest artifact/output hashes;
confirmed guest update completion; and manual lifecycle checks for this exact
candidate remain open. Earlier version-specific checks are retained separately.

Publisher signing is not configured. A signed candidate must be built and tested
as distinct bytes, including its fresh customer download and installation path.
No stable public release or deployment is established by this record. The PR
remains a draft. Physical CAN qualification, real controller identification,
native HPT/Holley writing, controller unlock and vehicle flashing remain unavailable.
