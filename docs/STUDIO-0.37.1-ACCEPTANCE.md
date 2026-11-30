# Studio 0.37.1 learning workflow acceptance

November 28, 2026. Synthetic data on the development PC, Windows 11 Home build
26300. No customer files, physical device or vehicle were accessed. This is an
unsigned development preview, not a final signed release.

## Change and regression evidence

The packaged 0.37.0 application displayed “Replace this unsaved learning case?”
immediately after a verified successful save. The baseline regression reproduced
that incorrect prompt. In 0.37.1, only a verified save of the current generation
clears the case's unsaved state. Canceled, failed and browser-unconfirmed saves,
newer edits during saving, and unattached measurement notes remain protected.

Case replacement also checks the comparison's independent unsaved state.
Saving a case cannot mark its comparison note, run setup or sensor-check evidence
as saved. Canceling replacement retains those inputs.

The Windows learning harness verified full saved JSON against expected records:

- Original/final synthetic HPT identities and before/after CSV references.
- Explicit channel mappings, tune associations and timeline notes.
- Zero, missing and nonnumeric readings, repeated timestamps and selected ranges.
- RPM/absolute-pressure band selections, separate run setup and partial sensor
  check records; no improvement or sensor validation is inferred.
- Saved-case reopening requires fresh CSV fingerprint checks. A changed CSV is
  rejected; correct sources restore the comparison with recomputed summaries.
- Reopened comparison contents and saved bytes match, including all notes.
  Changing a time range invalidates the previous comparison.
- Canceled/failed saves, edits during delayed saving, pending attachment notes,
  and separate comparison/setup/sensor edits retain replacement protection.

Windows CI runs this harness against both the portable packaged runtime and the
installed executable, preserving its proof and synthetic JSON artifacts.
Destination selection is controlled by the harness; these are real IPC/disk
writes but not manual Windows file-dialog acceptance.

## Exact local candidate

Runtime source commit: `00d997fd889cbe7a15b3f1d5d978cb3cc93d3f8f`, clean working
tree at packaging. Later changes expand test coverage and documentation only.
ASAR SHA-256:
`deb71142bb58d27e3920622b0e3e609bf05b83b6f5dbdfc2bd6d2af1ca2e0f80`.
All 75 application files matched source; the Windows serial binding loaded.

| Unsigned artifact | Bytes | SHA-256 |
|---|---:|---|
| `DD84-Calibration-Studio-0.37.1-Windows-x64-preview-Setup.exe` | 110928953 | `ea0d9710cf8a627039a5b0e7fa24b0c4c7dcf68ed0c42f0d8efb0c525c167587` |
| `DD84-Calibration-Studio-0.37.1-Windows-x64-preview.zip` | 154937842 | `dcfd0c702456f04e4ef2871d4d92e4faf936188562f984f393a5a09a20ddd892` |

Package: `products/dd84-desktop/dist/release-0.37.1/`.
Distribution manifest: `products/dd84-desktop/dist/installer-0.37.1-r1/`.
The prior 0.37.0 downloads remain separate. CI builds have their own hashes and
acceptance records; they must not inherit the hashes in this table.

## Validation and outstanding gates

Passed: 271 Studio tests, 70 browser/workspace checks, seven distribution/signing
policy tests including rejection of the actual unsigned executable, production
web build, and zero reported vulnerabilities in desktop and installer dependency
audits. Existing packaged recovery, measured-case, log, draft, comparison,
software-bench, zoom and minimum-window acceptance passed with no renderer errors.

Installer acceptance also passed: all 86 installed and portable payload files
matched, the Start menu shortcut targeted the branded executable, both Windows
harnesses passed from the installed path, running-app install/removal was refused,
same-version reinstall retained saved work, downgrade/data-deletion guards held,
and removal preserved saved files while removing program registration/shortcut.
These were silent installation tests on the development PC, not clean-machine or
interactive installer acceptance.

Local evidence is under `c/outputs/`: `dd84-native-9sJ22c/native-proof.json`, and
`studio-release-2026-11-28/dd84-learning-plKJae/learning-proof.json` with complete
synthetic saved records. Installer proof and its nested native/learning outputs
are in `studio-release-2026-11-28/dd84-installer-pD5UZc/`.
The old-runtime failure is recorded separately in
`dd84-learning-MS7EcH/learning-failure.json`.

The manual keyboard-only attempt did not proceed: the Windows computer-use helper
reported `failed to activate captured window` twice, including after refreshing
the target. No keyboard-only pass is claimed. The 0.37.1 branded window was
observed, but prior 0.37.0 native-dialog evidence does not qualify this candidate.

At the November 28 checkpoint, clean Windows installation/workflow, remaining
manual-dialog and full keyboard acceptance, cross-version migration, broader
OS/display coverage, and public signing remained open. The [November 30
follow-up](STUDIO-0.37.1-UPGRADE-ACCEPTANCE.md) records new keyboard, learning-case
native-dialog and real cross-version results; it supersedes those specific open
items without changing this candidate. See the current
[release handoff](WINDOWS-RELEASE-HANDOFF.md). No signing
account, subscription, certificate or paid resource was created. Native HPT/Holley
writing, automatic learning and vehicle flashing remain unavailable.
