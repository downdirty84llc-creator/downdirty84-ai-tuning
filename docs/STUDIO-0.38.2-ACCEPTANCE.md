# Studio 0.38.2 preview evidence

Updated December 10, 2026. This is an unsigned Windows preview, not a final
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

- All three local dependency audits reported **zero vulnerabilities** on December 7.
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

## Observed installed Windows guest checks, December 7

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

## Independent portable baseline checks, December 9

A full clone of the powered-off pre-Studio snapshot
`Pre-Studio-post-update-2026-12-02`
(`1921b3e6-b85d-4a22-b0f5-e4f1e3061d55`) was created as
`DD84 Studio Portable Baseline 2026-12-09`
(`6a5dd5fa-b7ba-4935-be67-20410c49bf12`). The original installed guest and its
saved files were preserved. After the owner signed in, the clone's desktop was
directly observed. No Studio installer, development tools or Guest Additions
were run in this clone before portable first launch.

The exact host-verified ZIP was opened from the read-only `DD84_STUDIO_0382`
DVD. Windows Explorer's **Extract All** copied it into the newly created
`C:\Users\DD84Test\Downloads\New folder`; the executable and companion files
were visible after extraction. Opening that executable displayed the DD84 logo,
green home and **PREVIEW 0.38.2**. No blocking security warning was observed on
this local-media path. This does not test an internet download's reputation.

The following checks passed through the native guest UI using synthetic data:

- Created the six-parameter sample; changed MAF 2000 Hz from 10 to 12 g/s.
  Studio showed original 10, working 12 and +2 (20.00%).
- Canceled the first native project save. Studio explicitly reported no file
  written and retained the open work. Retried and saved
  `Documents\DD84-project.json`; Studio reported verified file contents.
- Reopened that file through the native picker. The 10/12 values and one-change
  review persisted, other visible MAF rows were unchanged, and Undo was disabled.
- Entered the synthetic note `vm`. Closing displayed **Close with unsaved work?**;
  **Keep editing** returned to the project and retained the note.
- Exported `Documents\DD84-review-draft.json` through the native save dialog.
  Studio reported verified contents and then closed normally without an unsaved
  warning. Both saved files remained visible in Documents.
- Opened the new review in Notepad independently. Visible fields included
  `DD84_STUDIO_REVIEW_V2`, `SIMULATION_ONLY`, `LOCAL_DRAFT_NOT_RELEASED`,
  `SIM-ECM-01`, note `vm`, `Airflow.MAF.Curve`, index 0, coordinate 2000,
  before 10, after 12, unit g/s and delta 2. This is visual field inspection,
  not a full file/hash validation.

Settings > System > About independently confirmed Windows 11 Enterprise
Evaluation **26H2, build 26300.9974**, with a 64-bit OS and x64 processor.
The desktop watermark's base build string was not used as the full OS build.
The guest clock/export timestamp differs from the client date; chronology here
uses December 9, 2026. Update completion and Windows display scale were not
verified. Keyboard input used VirtualBox's Soft Keyboard, including Tab/Shift+Tab,
Enter and Alt+F4; this is scoped keyboard coverage, not all-workspace acceptance.

Intermittent VirtualBox input/display delay and one computer-control connection
reset required fresh observations and short input batches. No Studio regression
was established in these completed paths. Local preparation and observation JSON
are retained under `outputs/studio-release-2026-12-09/` in the workspace parent;
the completion record is `portable-baseline-acceptance-0.38.2.json`.

## Manual reinstall and removal, December 10

The original installed guest (`9d5adfcf-c1ab-40a0-b465-299455e65759`)
started from its preserved current state, and the owner signed in to `DD84Test`.
The independent portable baseline clone remained saved and untouched. The
original guest's snapshot name in its window title does not establish that its
current state is clean; no baseline restore was performed for this lifecycle test.

- Host Setup/ZIP hashes matched the exact local candidate above before testing.
- Documents contained `DD84-project.json`, `DD84-review-draft.json`,
  `DD84-vehicle-intake-ECM.json` and `DD84-vehicle-intake-TCM.json` before reinstall.
- The exact DVD Setup completed a same-version, current-user reinstall without
  elevation. The branded completion page was observed and closed normally.
- The registered Start menu shortcut launched **PREVIEW 0.38.2**. Its native
  picker reopened the retained project. Review showed one changed value:
  `Airflow.MAF.Curve`, 2000 Hz, **10 to 12 g/s**, originals preserved,
  simulation only. Studio then closed normally with no new edits.
- Windows Settings listed Studio 0.38.2 under Down Dirty 84 LLC. Normal removal
  through that entry completed in the branded uninstaller. The app entry vanished
  and the installed-app count decreased from 32 to 31.
- All four saved Documents files remained visible after removal, with the same
  displayed sizes and modification dates. This confirms file presence, not
  complete byte equality. Guest output hashes and Start shortcut removal remain
  separate open checks. The original guest is now **uninstalled**.

No customer files, physical interfaces, development tools or Guest Additions were
introduced. Local observations are in
`outputs/studio-release-2026-12-10/installed-lifecycle-0.38.2.json` in the workspace
parent. VM input delay required fresh observations; no Studio regression was
established in the completed workflows.

### Offline artifact checker

The standalone checker in `tools/studio-installer/` compares locally selected
Setup/ZIP bytes with an embedded distribution manifest and exports a scoped JSON
report. Its generator verifies both actual host artifacts and refuses overwrite.
Nine tests cover altered bytes, missing/duplicate/extra files, unreadable data,
digest failure, manifest validation, CSP pinning, Windows CRLF script handling
and generation from actual files.
The three payload tests and four signing tests also passed; Windows rejected the
actual unsigned candidate in the signature test.

The generated local HTML and a new read-only `DD84_CHECK_0382` DVD are prepared.
The candidate Setup, ZIP and ASAR are unchanged. Windows CI now builds a checker
for its own manifest and includes it in its distribution artifact. A checker match
is not publisher authentication, signature verification or final release approval.
After the owner completed Edge's first-run choices, the checker ran inside the
original guest from `E:\DD84-release-file-checker.html`. Both exact files were
selected together through the native picker. The browser reported **Both release
files match the expected manifest**, and displayed these computed results:

| File | Actual bytes | Actual SHA-256 |
|---|---:|---|
| Portable ZIP | 154945613 | `9325adced48f6bd887c9518bf8f4774d8e9f04263975fa77cdd2b22950e08557` |
| Setup EXE | 110931430 | `580aa41b6fa13c44014bb3e11b30b7995d4ee02aa16d155b6dbf77a406f6d5d1` |

**Save verification report** downloaded `DD84-release-file-check-0.38.2.json`.
Opening it once in Notepad independently showed `DD84_RELEASE_FILE_CHECK_V1`,
`unsigned-preview`, the expected manifest hash, `allArtifactsMatched: true`,
both actual byte counts/hashes and both `matched` statuses. Notepad reported
1,135 characters. The report's guest-clock `observedAt` is
`2026-12-09T23:43:51.046Z`; the actual client observation date is December 10.
That guest timestamp is not reliable chronology. These are artifact hash checks,
not hashes of the saved calibration/review/intake outputs or a signature check.

After removal, Start search for `dd84` no longer displayed the registered
`DD84 Calibration Studio` shortcut. Its remaining `DD84-Calibration-Studio.exe`
result's **Open file location** led to `Downloads\New folder`, the older portable
copy. This distinguishes that retained executable from the removed installed
shortcut; direct inspection of the Start shortcut directory remains unperformed.
The original VM session was saved successfully with the report retained inside it.

## Independent installer baseline checks, December 10

Created `DD84 Studio Installer Baseline 2026-12-10`
(`37075a08-3083-4865-a7b2-0dd17c60e76f`) as a full clone of the offline
pre-Studio snapshot `1921b3e6-b85d-4a22-b0f5-e4f1e3061d55`, using
VirtualBox's explicit `--snapshot` and `--mode machine` options. The new disk
reports `Parent UUID: base`, establishing an independent copy rather than a
linked clone. The original lifecycle VM and December 9 portable clone both
remained in `saved` state. No existing snapshot was restored or discarded.

The new guest has 8 GiB RAM, three CPUs, NAT, disabled clipboard/drag-and-drop,
no host shares or USB filters, and separate read-only synthetic-fixture and
`DD84_CHECK_0382` DVDs. Preparation evidence is retained under the workspace parent's
`outputs/studio-release-2026-12-10/`. The [Oracle clone documentation](https://docs.oracle.com/en/virtualization/virtualbox/7.2/user/working-with-vms.html)
and installed 7.2.22 command help were checked for the full-copy procedure.

The owner signed in and the new guest desktop was observed. Before any Studio
installation or launch, Windows input was delayed and File Explorer eventually
displayed **Not Responding**. Saving and resuming the VM preserved the signed-in
session but did not clear the Explorer stall. Pause/resume and a normal ACPI
shutdown request also failed to produce a responsive desktop or observed
shutdown. The disposable installer clone was then reset to restart Windows and
returned to the lock screen. These stalls occurred before Studio installation;
they do not establish a Studio failure. The owner then signed in again, Explorer
responded, and testing resumed without development tools or Guest Additions.

The exact Setup from `E:\` (`DD84_CHECK_0382`) completed its first interactive
installation in this clone. The default **Only for me (DD84Test)** scope was
retained; no elevation prompt was observed. The green DD84 branded completion
page confirmed installation and closed normally. Start search displayed the
registered **DD84 Calibration Studio** app, which launched the branded home
showing **PREVIEW 0.38.2**, with Studio view size 100%.

The following first-install sample checks passed through the native guest UI:

- Created the six-parameter synthetic sample and edited MAF 2000 Hz from 10 to
  12 g/s. Original 10, working 12 and +2 (20.00%) were visible; other visible MAF
  rows remained unchanged.
- Canceled the native project save. Studio explicitly reported **Save canceled.
  No file was written; your work is still open.** Retried into Documents as
  `DD84-project.json`; Studio reported **File contents verified**.
- Reopened that file through the native picker. Original 10, working 12 and the
  20% difference persisted. Review showed one changed value in one parameter,
  originals preserved and simulation-only status. Empty Undo was separately
  confirmed on reopening later that day, as recorded below.
- Entered note `vm`. Alt+F4 displayed **Close with unsaved work?**. **Keep editing**
  returned to the project and the note remained visible.
- Exported `Documents\DD84-review-draft.json` through the native save dialog.
  Studio reported verified contents and then exited normally with Alt+F4, without
  an unsaved-work warning. Explorer showed both saved JSON files afterward.
- Opened the new review using Explorer's **Edit in Notepad**. Visible fields
  included `DD84_STUDIO_REVIEW_V2`, `SIMULATION_ONLY`, `LOCAL_DRAFT_NOT_RELEASED`,
  `SIM-ECM-01`, `DD84_SIM_DEFINITIONS_V1`, note `vm`, `Airflow.MAF.Curve`, index 0,
  coordinate 2000, before 10, after 12 and unit g/s. Notepad reported 3,155
  characters, UTF-8 and LF. This is independent visual field inspection, not a
  full saved-output hash validation.

VirtualBox's Soft Keyboard supplied the scoped keyboard checks because direct
guest input was intermittent. A computer-control connection restart and blank
guest display interrupted the review test; the display recovered on keyboard
input with the project intact. No Studio regression was established in these
completed paths. The initial OS-version inspection was interrupted by another
control-tool error; the resumed check below independently verifies this clone's
OS details. Guest timestamps are unreliable; this record uses the client
observation date, December 10.

The first-install sample workflow passed within the scope above. Full release
acceptance remains open. The prior two VM sessions and original baseline remain
preserved; no security settings changed, and no customer files or vehicle
interfaces were introduced. Local observations are retained in
`outputs/studio-release-2026-12-10/installer-baseline-acceptance-0.38.2.json`.
The installer VM session was initially saved successfully with Studio closed and
both synthetic files retained, then resumed for the checks below. The other two
VM sessions remain saved.

### Resumed OS, display and scanner CSV checks

Settings independently verified **Windows 11 Enterprise Evaluation 26H2,
build 26300.9974**, 64-bit OS and x64 processor in this installer clone.
The original Windows scale was **125%** at 1024 by 768. The scale selector
offered only 100% and 125%, and the resolution control was disabled. At Windows
100% with Studio view size 100%, registered Start launch and native project
reopening passed: original 10, working 12 and the other unchanged visible MAF
rows remained correct. **Undo was visibly disabled after reopening.**
Windows scale was restored to 125% and verified in Settings afterward. This is
scoped 100%/125% evidence, not complete workspace or 150%/200% scale acceptance.

The native picker imported the synthetic `D:\learning-before.csv`. Selecting
Engine RPM displayed the 0-to-4-second timeline with three numeric readings,
one missing cell and one nonnumeric cell. Expanded interval details showed
0 rpm, 1000 rpm with the missing duplicate-time reading retained, an interval
with no numeric readings for the invalid entry, and 2000 rpm at the inclusive
endpoint. No missing values were filled. The visible measurement checks also
identified five numeric MAP samples and correctly retained candidate-only status.
This checks CSV import, channel selection and interval rendering; segment export,
log-review reopening and every other workspace remain separate manual checks.

Windows Update first required a restart for KB5135566. After the owner restarted,
signed in and completed Edge setup, Settings independently showed **You're up to
date**. Update history listed KB5135566 and the .NET Framework security update
KB5137299 as successfully installed December 10. System > About confirmed
**Windows 11 Enterprise Evaluation 26H2, build 26300.10248**, 64-bit OS and x64
processor. The earlier 26300.9974 observations remain specific to their pre-update
checks. No authentication or privacy choices were automated. Observations are
retained in the workspace parent's
`outputs/studio-release-2026-12-10/extended-guest-acceptance-0.38.2.json`.

### Offline saved-file preservation checker

`tools/studio-installer/prepare-saved-file-checker.mjs` generates a separate
offline page for recording synthetic JSON/CSV file hashes before lifecycle tests
and comparing the same files afterward. Reports distinguish a baseline from an
unchanged-byte comparison and reject incomplete baselines. Missing, changed,
renamed, unexpected, duplicate or unreadable files cannot pass. File-count and
size limits, selection resets, read failures and CSP pinning are tested. Reports
contain names, sizes and hashes, not file contents or full paths. Network access
is blocked. A match does not validate calibration semantics or publisher identity.

All **26/26** local distribution checks passed, including ten saved-file checker
tests, nine artifact checker tests, three payload tests and four signing tests.
The actual generated script's download handler and controls during pending reads
were also exercised; clearing a selection cannot download a stale report.
The signing check rejected the actual unsigned candidate. Windows CI generates
and uploads both offline checkers alongside its own distribution. Neither checker
changes the candidate Setup, ZIP or runtime bytes.

Inside the updated installer clone, Edge opened the checker from the read-only
`DD84_SAVED_QA` DVD. The native picker selected both synthetic Documents files,
and **Save report** downloaded `DD84-saved-files-baseline.json` before removal.
Windows Settings then listed Studio 0.38.2, Down Dirty 84 LLC, 372 MB. Normal
uninstall completed through the branded wizard; the Studio entry disappeared and
the installed-app count decreased from 32 to 31. This clone is now uninstalled.

After reloading the checker to clear the previous result and selections, the
native picker loaded the downloaded baseline and reselected both Documents files.
The result was **All selected files are unchanged from the baseline**:

| Saved file | Bytes | SHA-256 before and after removal |
|---|---:|---|
| `DD84-project.json` | 2158 | `8d3c512e31b868d03445b4f89d11b9db93d36da87d41d6627ed0be887cf52ae1` |
| `DD84-review-draft.json` | 3155 | `94d2a1d2cd1f79ec740f1582218ad39031cb84b6ff340e557671fef1643cb6a4` |

The comparison was downloaded as `DD84-saved-files-comparison.json` and opened
once in Notepad. Independent inspection showed `DD84_SAVED_FILES_V1`, phase
`comparison`, both `unchanged` statuses, matching expected/actual sizes and hashes,
`allFilesRead: true` and `allFilesUnchanged: true`. Its baseline-report SHA-256 was
`e2cb60bd83b675867b358385a82ac0f5bea3713d9b96b32844f91d4f40ab9ede`.
The reports' guest timestamps are not reliable chronology. This establishes byte
preservation of these two synthetic outputs across this normal uninstall, not
semantic correctness, every file type or the original guest's four outputs.

Explorer directly inspected `%APPDATA%\Microsoft\Windows\Start Menu\Programs`
after removal. Its complete ten-item listing contained no DD84 shortcut or DD84
program folder. The Studio profile under Roaming remained, as intended; removal
does not erase saved work. This closes the shortcut-directory inspection for
this installer clone, separately from the original guest's Start search result.

### Published checker validation

Both workflows passed on checker implementation commit `2bad3b5`:

- [CI](https://github.com/downdirty84llc-creator/downdirty84-ai-tuning/actions/runs/48576425495).
- [Windows](https://github.com/downdirty84llc-creator/downdirty84-ai-tuning/actions/runs/48576428233), attempt 2, including full installer lifecycle and artifact upload.

The first Windows attempt failed when the installed-app test did not observe an
updated synthetic recovery note within five seconds. The earlier packaged native
test in that same run passed. An unchanged rerun passed; no assertion or timeout
was relaxed. The intermittent failure's cause remains unconfirmed and is retained
in the evidence rather than described as a diagnosed fix.

## Remaining release gates

Further portable testing after removal extracted the exact ZIP into a new
`Downloads\New folder` in the updated installer clone. PREVIEW 0.38.2 launched,
and the native picker reopened the retained project with its one MAF 2000 Hz
10-to-12 g/s change and originals preserved. Importing the synthetic CSV,
selecting RPM 0-to-1 seconds, saving `DD84-log-segment.json` with note `vm`,
resetting to the full range and reopening the segment restored the range and
note after CSV fingerprint verification and interval recalculation. The selected
range retained two numeric readings and one missing duplicate-time cell.
`DD84-log-inspection.json` also saved with verified contents and reopened after
source verification and measurement recalculation.

Closing then displayed **Close with unsaved work?** despite the saved/reopened
reports. **Keep editing** retained the work. Source inspection confirmed that
log, file-pair and difference reports never clear their unsaved flags after
successful saves. This is a release usability defect; normal clean exit is not
claimed for this workflow. The repair and its regression tests are tracked in
[0.38.3 acceptance](STUDIO-0.38.3-ACCEPTANCE.md).

Full clean-guest workspace, keyboard and additional Windows-scale coverage, other
saved-output types and remaining manual workflows for this exact candidate remain
open. The updated installer clone now has verified update completion, unchanged
project/review hashes across removal and direct shortcut-directory inspection.
Same-version reinstall, registered
Start launch, retained-project reopening, normal removal and saved-file presence
passed December 10. Independent first-install sample editing, cancellation,
save/reopen, review protection/export, Notepad inspection and normal exit also
passed December 10. Earlier version-specific checks are retained separately.

Publisher signing is not configured. A signed candidate must be built and tested
as distinct bytes, including its fresh customer download and installation path.
No stable public release or deployment is established by this record. The PR
remains a draft. Physical CAN qualification, real controller identification,
native HPT/Holley writing, controller unlock and vehicle flashing remain unavailable.
