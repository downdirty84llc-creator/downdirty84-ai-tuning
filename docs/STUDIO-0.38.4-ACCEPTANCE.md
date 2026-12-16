# DD84 Calibration Studio 0.38.4

December 16, 2026 · Unsigned Windows x64 preview · Down Dirty 84 LLC

This preview fixes keyboard navigation on small displays. Paid signing remains deferred. Neither the local preview nor an expiring GitHub Actions artifact is a public customer release.

## Exact local build

The working tree was clean at packaging on `59af2f7c7b50098603faf7cd334f936ea62ffff0`. Verification matched 77 application files to source and found no unexpected application files. The serial binding loaded without hardware access.

| Artifact | Bytes | SHA-256 |
| --- | ---: | --- |
| `DD84-Calibration-Studio-0.38.4-Windows-x64-preview.zip` | 154946855 | `7c82a5e9b292e291f97e63362e5d41b592cd407656f3968b7b03b5cfc00b2ab9` |
| `DD84-Calibration-Studio-0.38.4-Windows-x64-preview-Setup.exe` | 110933823 | `9cddfcea59aeb7eef9338161b3b1b87866c344d5ab0da24d6893a202ec10c584` |

- Application ASAR `78820e994c33b7d8f8f55c85ec3b20b57309bbd08e41e41c6d561fe65a48e1a0`
- Distribution manifest `26f650c3dd44ac27ff95423b3d0d25af8a11cc37c78338fd687783ef1f0c947b`
- Setup signature `NotSigned`. Hashes confirm byte identity only.

CI builds from the same source have independent manifests. Never use the local hashes above to validate a different build.

## What changed

The 0.38.3 keyboard test found three partly obscured focus targets in 2,508 observations. The new sample heading fell behind a new status message, comparison notes extended below the window at 175% app zoom and the Home heading was clipped in the minimum window at 200%. Additional simulated displays exposed clipping on six Help table buttons.

Studio measures the actual navigation and message bars and scrolls focused controls into view after the layout settles. In a wide table, only the table pans horizontally when its focused control crosses an edge. Short windows use compact controls. Focus and the current edit stay with the user.

## Windows host checks

- 282 Studio tests and 26 installer, checker and signing-policy tests passed with no skips.
- Packaged keyboard testing covered eight workspaces, two window sizes and all five app zoom steps from 100% through 200%. Each of five display scales passed 80 cases. The host used 200% scaling. Electron simulated 100%, 125%, 150% and 175% independently. In total, 400 cases recorded 12,540 focus observations with no obscured centers, missing outlines or page overflow. The test checked original and working sample values across Tab and Shift+Tab.
- The first simulated 175% run stopped after 40 cases because the native frame measured 703 × 552 for a requested 700 × 550. A test-only correction allows up to three device-independent pixels of fractional frame rounding, records actual sizes and still tests the real viewport. The same application passed all 80 cases on rerun. The incomplete run is excluded from the total.
- Offline Chromium checks matched the exact Setup and ZIP and rejected a one-byte alteration and a missing ZIP. Five saved synthetic JSON/CSV records matched the earlier migration proof. Reordering passed, while a changed file, missing file and invalid baseline failed as expected. Both checkers fit 1280 × 900, 700 × 550 and 360 × 800 with no external requests or page errors.
- A [semver advisory](https://github.com/advisories/GHSA-rfgr-cjwv-66j6) stopped the earlier Windows audit. The frontend lockfile now uses 6.3.2. The desktop and installer use 7.8.6 for the affected 7.x dependency. All three local npm audits reported zero known vulnerabilities at the time of testing.
- [CI](https://github.com/downdirty84llc-creator/downdirty84-ai-tuning/actions/runs/49784634640) and [Windows acceptance](https://github.com/downdirty84llc-creator/downdirty84-ai-tuning/actions/runs/49784634758) passed on the packaging commit. Windows uploaded six test and distribution artifacts.


## Installation, migration and removal

The exact Setup and extracted portable ZIP each matched all 86 staged files. The Windows host confirmed the per-user Start shortcut and icon, reinstall, protection while running, rejection of the app-data deletion switch, saved-file survival and registration removal. Both the packaged and installed applications passed recovery, measured cases, learning and 34 save-state checks with normal closing and no page errors. The installed app also passed the 80-case keyboard run at the host's 200% display scale.

Studio also launched directly from the fully extracted ZIP in a separate test profile. The same recovery, measured-case, learning, 34 save-state and 80 keyboard cases passed there. These separate installed and extracted runs are excluded from the 400-case display matrix.

Two actual unsigned installer pairs passed on the development PC.

| Earlier preview | Upgrade | Earlier installer retry | Saved data |
| --- | --- | --- | --- |
| 0.38.2 | 0.38.3 | Refused downgrade with code 2 | Project, review, recovery copy, log and segment preserved |
| 0.38.3 | 0.38.4 | Refused downgrade with code 2 | Project, review, recovery copy, log and segment preserved |

Both runs used an isolated profile with synthetic data, silent installation and controlled save destinations. Each candidate required explicit recovery. Reopened projects saved identically. Recomputed log and segment reports matched their originals byte for byte. Removal preserved the saved data and cleared the test program registration and Start shortcut. The 0.38.4 upgrade was independently rechecked against all ten saved-file hashes after removal.

### Reproduce on a disposable Windows account

Use both original distribution folders with their manifests, payload directories, Setup, ZIP and SHA-256 files. Run the candidate lifecycle test first. The migration test exits if an existing Studio registration, shortcut or unrelated Setup cache would be replaced.

```powershell
$dist = 'products/dd84-desktop/dist'
$previous = "$dist/installer-0.38.3/distribution-manifest.json"
$current = "$dist/installer-0.38.4/distribution-manifest.json"
node scripts/test-studio-installer.mjs $current
node scripts/test-studio-upgrade.mjs $previous $current --saved-logs
```

To repeat the scale checks, run `node scripts/test-native-accessibility.mjs <path-to-Studio.exe>` at the real display scale. To simulate another display scale for this process, set `DD84_TEST_SCALE` to 1, 1.25, 1.5, 1.75 or 2. Each run writes the actual frame and viewport measurements, renderer pixel ratios, focus checks and application hash to an isolated evidence folder.

## Clean Windows installer test

On December 16, the independent Windows 11 installer guest ran the exact 0.38.4 preview from the read-only DD84_CHECK_0384 disc. The virtual machine's name still includes 0.38.3, which was current when the clone was created. The Setup wizard, running app badge and Installed apps entry all identified 0.38.4.

- Setup completed for DD84Test only. The branded shortcut appeared in Start under Recently added and opened Studio twice.
- With recovery off, all six synthetic parameters opened. At 2000 Hz, the MAF control changed the working value from 10 to 12 g/s. The original stayed at 10, and the difference showed +2 (20.00%). The VM did not reliably deliver simulated typing, so this manual edit used the number control.
- Canceling the native save kept the work open and left the Documents picker empty. Closing prompted for unsaved work. Keep editing returned to the project. Saving DD84-project.json then produced a file verification message and Studio closed normally.
- A new Start launch and the native file picker reopened the project from Documents. The original 10, edited 12 and 20% change survived. A pre-removal copy went into the guest's empty Downloads folder.
- Normal removal in Windows Settings completed. Studio disappeared from the alphabetical Installed apps list, and the count dropped from 32 to 31. Both copies still showed 2.10 KB. Notepad opened the Documents original after removal and showed 2,158 characters, DD84_STUDIO_V2, SIMULATION_ONLY, SIM-ECM-01, Airflow.MAF.Curve, the 2000 Hz first point, original 10 and working 12. This is a field check. The guest browser was still in first-run setup, so no before-and-after hash comparison was made in this VM.

**Display regression found.** At 1024 × 768 and 100% Studio zoom, the message and navigation bars partly obscured the edit heading after clicking New or opening the saved project. The earlier keyboard tests did not exercise these pointer paths. The [0.38.5 fix and tests](STUDIO-0.38.5-ACCEPTANCE.md) are separate from this build. Independent portable first launch was deferred in favor of testing the corrected version.

## Remaining acceptance

Remaining work includes full assistive-technology and physical display coverage, public signing if approved, a stable delivery channel and fresh customer-download checks. This is offline software testing only. Native HPT/Holley writing, native HPL sample decoding, automatic tuning, controller unlocks and ECU flashing remain unavailable. No customer files or physical devices were used.
