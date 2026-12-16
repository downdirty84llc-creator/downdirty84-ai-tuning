# Studio 0.37.1 native and upgrade acceptance

November 30, 2026. Development PC: Windows 11 Home 10.0.26300, primary display
scale 200%, Studio view size 100%. Only synthetic records and separate test
profiles were used. No customer files, board or vehicle were accessed.

The candidate was not rebuilt. Its runtime ASAR remains
`deb71142bb58d27e3920622b0e3e609bf05b83b6f5dbdfc2bd6d2af1ca2e0f80`.
Installer and ZIP hashes remain those in the
[0.37.1 candidate record](STUDIO-0.37.1-ACCEPTANCE.md). These results do not
qualify a different build with the same version label.

## Native keyboard and file dialogs

The desktop control helper worked after the earlier November 28 activation
failure. The calibration sample was operated using keyboard input only, without
mouse clicks, DOM automation or programmatic focus:

- Navigated from Home to Calibration projects and created a synthetic sample.
- Renamed it and changed the first MAF value from 10 to 12. Original 10 remained.
- Entered a review note. Canceled the native Save dialog; no canceled file was
  created and the edit/note remained open.
- Saved the project through the Windows dialog. Closing with its review unsaved
  offered **Keep editing**; selecting it preserved the note.
- Saved the review separately and reopened the project through the native Open
  dialog. Name, original 10 and working 12 remained. The app then closed normally.

Independent Node verification compared the complete project and review JSON with
the expected synthetic records, normalizing only the bounded review timestamp.
Visible focus indicators and keyboard access passed for this scoped workflow.
This did not repeat overwrite confirmation or qualify every workspace for
keyboard-only use.

| Saved output | SHA-256 |
|---|---|
| `keyboard-project.json` | `537a5ab3c51822f9efc22e38f20d84b79c63e4266aac08537e6aad7ba9958277` |
| `keyboard-review.json` | `2eeb6cc23b6d1e12fe6c493abc3f3d0213ab0481ac5abc19ad967b131511cc91` |

## Native learning-case save and reopen

Opened the earlier synthetic measured learning case through Windows Open,
saved a separate copy through Windows Save, then reopened that copy. No false
unsaved-case confirmation appeared after the successful save. Studio still
required CSV rechecks before recomputing measurements.

The complete saved copy was byte-identical to the 2,275-byte source:
`6baf58f2da7b70b9a8c394d4eb9dcd1533ebb66469dd2ee0547f78d91665e095`.
This was a native input/dialog test using both mouse and keyboard. It did not
manually repeat CSV rechecking or log-window comparison export; those remain
covered by the separately identified automated Windows harness.

### Follow-up: native CSV rechecks and comparison export

Later November 30, reopened the saved case in the same exact 0.37.1 runtime,
using another isolated test profile. Rechecked both original synthetic CSVs
through real Windows Open dialogs. The source fingerprints matched, and the
displayed counts were recomputed. Selected the before/final stages, RPM and
independent full-recording windows (0-4 seconds and 10-14 seconds).

Built the comparison with an explicit synthetic-test note, saved it through the
native Save dialog and reopened it through Open. Studio reported that the case
and checked CSVs matched and all summaries were recomputed; the note remained.
The application then closed normally without a false unsaved-work warning.

| RPM summary | Before | After |
|---|---|---|
| Rows / numeric / missing / nonnumeric | 5 / 3 / 1 / 1 | 4 / 3 / 1 / 0 |
| Minimum / maximum | 0 / 2000 | 1100 / 2200 |
| Duplicate timestamps | 1 | 0 |

Independent Node verification compared the complete saved JSON with a comparison
rebuilt from the case and both source CSVs, and separately asserted the counts,
extrema and duplicate timestamps. All passed with exit 0. The 18,758-byte
`manual-csv-comparison.json` SHA-256 is
`e297860928a02f4fb241bdcb0756323d284e39f4b56e188eb0b9fcf257bda933`.
The case and runtime hashes above remain unchanged.

This closes the scoped development-PC native CSV recheck/comparison save/reopen
path. It does not establish matched vehicle conditions, a performance gain,
automatic learning, full keyboard accessibility or clean-Windows acceptance.
`learningReady`, `automaticApplication` and `operatingConditionsMatched` remained
false.

## Actual 0.37.0 to 0.37.1 upgrade

Added `scripts/test-studio-upgrade.mjs`. It refuses an existing Studio
registration/shortcut, verifies the two installer hashes, and confines test
installation/removal to its generated folder. It uses the real installers and
packaged applications; the driver controls save destinations. No Windows
security setting is changed.

| Artifact | SHA-256 |
|---|---|
| Baseline 0.37.0 r4 Setup | `b2f54f7b0191b71c82a828f151341645cc80f4c2b942e9b2c483f6197cb81b4c` |
| Baseline runtime ASAR | `cdcf4d8bd42ec669ac811798162600cbb6b9e92b2cb8d60b64ecb146ee084aa9` |
| Candidate 0.37.1 r1 Setup | `ea0d9710cf8a627039a5b0e7fa24b0c4c7dcf68ed0c42f0d8efb0c525c167587` |

Passed with exit 0 and no renderer errors:

1. Installed 0.37.0 and verified all 86 program files, version registration and
   the Start menu target/icon. Saved a synthetic project and review using that
   application, enabled local recovery, then made additional unsaved edits.
2. Closed the test process after the full recovery snapshot reached disk and
   installed 0.37.1 over the same location. All 86 candidate program files
   matched; the saved files, recovery record and user-owned sentinel were
   byte-identical immediately after installation.
3. Launched 0.37.1 with the same isolated profile. Recovery required explicit
   **Restore recovered project**. Restored edits and note matched in full, Undo
   started empty, and complete recovered project/review saves were verified.
4. Reopened the original saved 0.37.0 project and saved it with 0.37.1. The
   resulting project bytes were identical, with originals preserved.
5. Ran the actual older installer against the new installation. It returned 2,
   preserving new program bytes, registration and saved work. No synthetic
   version-registry substitution was used in this downgrade check.
6. Uninstalled 0.37.1. Program files, shortcut and registration were removed;
   saved files and recovery remained unchanged. Recovery's later legitimate
   updates were frozen after app use before checking downgrade/removal.

Repeat from the repository root with both retained local distributions:

```powershell
$env:DD84_INSTALLER_OUTPUT = '<existing disposable evidence directory>'
node scripts/test-studio-upgrade.mjs products/dd84-desktop/dist/installer-0.37.0-r4/distribution-manifest.json products/dd84-desktop/dist/installer-0.37.1-r1/distribution-manifest.json
```

This command requires Windows and the repository's Playwright dependency. It
qualifies unsigned preview distributions only. It is a local acceptance command,
not an added CI version-pair job; baseline installers must be retained separately.
The test covers synthetic calibration project/review and recovery compatibility,
not every record format, arbitrary older versions or an automatic updater.

## Retained evidence and remaining gates

Local proof and synthetic files are under
`c/outputs/studio-release-2026-11-30/`:

- `keyboard-proof.json`, `keyboard-project.json`, `keyboard-review.json`.
- `manual-learning-proof.json`, `manual-learning-case.json`.
- `manual-csv-proof.json`, `manual-csv-comparison.json`, `manual-csv-reopen.png`
  and the independent `verify-native-csv.mjs` verification script.
- `dd84-upgrade-NfFJum/upgrade-proof.json` and its baseline/recovered records.

All test Studio windows exited. The test installation and Start menu registration
were removed. Existing candidate downloads and runtime bytes remain unchanged.

Still open: first launch and interactive install/removal in a clean Windows guest
or another PC, remaining native-dialog/full keyboard workspace paths, additional
OS/display configurations, owner signing identity/account and signed-artifact
acceptance. No subscription or signing certificate was purchased. Studio remains
an unsigned preview; native HPT/Holley writing, automatic tuning and vehicle
flashing are unavailable. See the [release handoff](WINDOWS-RELEASE-HANDOFF.md).
