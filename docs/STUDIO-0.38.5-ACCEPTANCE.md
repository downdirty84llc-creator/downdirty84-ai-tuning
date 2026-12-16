# DD84 Calibration Studio 0.38.5

December 16, 2026 · Down Dirty 84 LLC · Unsigned Windows x64 preview

## What changed

The [0.38.4 clean Windows test](STUDIO-0.38.4-ACCEPTANCE.md#clean-windows-installer-test) showed that clicking **New sample project** or opening a saved project could leave the edit heading hidden behind a status message. Both paths focused a heading before the navigation and message bars finished resizing. The later scroll adjustment previously required a visible keyboard focus indicator.

Studio now rechecks the position of programmatically focused section headings after the bars resize. The adjustment keeps the same focus target. Keyboard handling and file formats are unchanged.

## Local packages

The source checkout was clean at `ac2ebec9b649a7f669083caa4357fe6d966887b6`. Verification matched all 77 application files, found no unexpected application files, and loaded the serial binding without accessing hardware.

| Windows file | Bytes | SHA-256 |
| --- | ---: | --- |
| `DD84-Calibration-Studio-0.38.5-Windows-x64-preview-Setup.exe` | 110937201 | `bf4a12e4e4d605cac43d5b77dec0e40f8e49d0393a925cf08725040b1af7da39` |
| `DD84-Calibration-Studio-0.38.5-Windows-x64-preview.zip` | 154946988 | `5dcd9cfce40b4c890d9196a8c133c0724345009b301feac9f1cf028dce35ddfe` |

- Application archive SHA-256 `bbfa87c5a4f3225401faab2b59e1e36ab40f81fb66f0dc26aa532ccb455301be`
- Distribution manifest SHA-256 `d39110ee4eaa7470a4f9aef5d4c04501d019694b9142b5993cd2eec68fede48c`
- Setup signature status `NotSigned`. Matching hashes establish byte identity only.

Both files were extracted independently. All 86 program files in each matched the manifest by path and SHA-256. The archive reader reported trailing data after the embedded 7z payload inside Setup and completed successfully. This comparison covers the embedded program files. The local Setup wizard still requires its own manual run.

## Verification

- 282 Studio tests, 26 distribution tests with the packaged executable and 74 workspace checks passed. The two mouse paths failed before the repair and passed after it at 806 × 530 CSS pixels with 125% scaling in headless Edge.
- The extracted ZIP opened in separate Windows test profiles for New and Open. The actual content area measured 807 × 531 at simulated 125% scaling. The status bar ended at 249.60 CSS pixels and the heading started at 257.24 for both paths. The top, middle and bottom of the heading were unobscured. Tab reached Project name. The Open check supplied a synthetic file through the test driver.
- All 400 keyboard cases passed on the extracted application. The host display ran at 200% and Electron simulated 100%, 125%, 150% and 175%. Each scale covered two window sizes, eight workspaces and five app zoom settings. Across 12,540 focus observations, no centers were obscured.
- The extracted app passed recovery after abrupt exit, original-value preservation, project and measured-case reopening, CSV mismatch rejection, learning-case comparison reconstruction and 34 save-state checks with normal close. These automated tests controlled file destinations and used synthetic inputs only.
- The offline package checker matched Setup and ZIP and rejected an altered byte and a missing ZIP. The saved-file checker compared five synthetic records with an earlier migration baseline and rejected modified, missing or invalid inputs. The start guide fit widths of 360, 819 and 1280 pixels, and its links resolved locally.
- [CI](https://github.com/downdirty84llc-creator/downdirty84-ai-tuning/actions/runs/49806718106) and [Windows verification](https://github.com/downdirty84llc-creator/downdirty84-ai-tuning/actions/runs/49806718108) passed on the source commit. The hosted Windows job tested installation, reinstall, running-app protection and removal on its own build. Its manifest is separate from the local one.

## Remaining tests

Run the [independent portable and installer checks](WINDOWS-CLEAN-TEST.md) with the exact files above, including native dialogs, the two mouse paths and retained-file checks. Confirm the upgrade from 0.38.4 on a disposable account. Physical display and assistive technology testing remain open. A customer release still needs a distribution decision and an independent download check. Paid signing remains deferred.

No customer files, controllers or vehicles participated in these checks. The software supports local drafts and evidence review. Native HPT/Holley writing, native HPL sample decoding, automated tuning, controller unlocks and ECU flashing remain unavailable.
