# Windows release handoff

**[0.38.5](STUDIO-0.38.5-ACCEPTANCE.md) is the current unsigned preview candidate.** On a small Windows
desktop the 0.38.4 status message covered the edit heading after a mouse click.
Studio now checks the position of a programmatically focused heading when
the navigation or message bar changes height. The regression test starts
separate fresh sessions for New and Open and checks the entire heading at
806 × 530 CSS pixels with 125% scaling. Run both paths again on the installed
and portable builds. Paid signing remains deferred and public release is on hold.

## Previous builds

**0.38.4** is covered by the
[December 16 acceptance record](STUDIO-0.38.4-ACCEPTANCE.md) for the exact
installer, ZIP, keyboard checks and Windows migration scope. This patch
improved keyboard focus visibility under the status banner and in
horizontally scrolling tables.

**0.38.3** corrected the save warnings. Updated-guest testing found permanent
unsaved-work warnings after log/report saves in 0.38.2. The repair separates
full-review and segment save state and preserves protection for failed,
canceled and superseded writes. See [0.38.3 acceptance](STUDIO-0.38.3-ACCEPTANCE.md)
for exact hashes and scope. Packaged and installed save-state checks, native
workflows, lifecycle tests, dependency audits and GitHub CI/Windows checks passed.
The updated VM passed per-user installation, registered Start launch, native CSV
review save/reopen with fingerprint verification and normal close without the
false warning. This VM is reused, not a new clean-baseline acceptance. The owner
chose to keep the preview unsigned on December 10; paid signing is deferred.
The 0.38.2 evidence below belongs to the earlier bytes.

Studio 0.38.2 was the preceding unsigned Windows preview. Its
[acceptance record](STUDIO-0.38.2-ACCEPTANCE.md) records the dependency audit fixes,
exact installer/ZIP hashes, passing local and GitHub tests, installer lifecycle
checks, and observed VM installation, Start launch and retained-project reopening.
December 9 independently passed portable first launch from the pre-Studio
baseline, synthetic edit/cancel/save/reopen, empty reopened Undo, review-note
protection, review export/Notepad inspection and normal exit. It is not a final
customer release. December 10 passed the exact candidate's manual same-version
reinstall, Start launch, retained-project reopening and normal Windows removal.
All four synthetic Documents files remained afterward. The original guest is now
uninstalled; the independent portable clone remains saved. Signing, remaining
installer-baseline workspaces, other saved-output types, full keyboard and
Windows-scale coverage, and remaining manual workflows are open.
The offline checker passed inside guest Edge for both exact Setup/ZIP hashes;
its saved JSON report reopened in Notepad with both matching results. Start search
no longer showed the installed shortcut; its remaining executable result was the
older portable copy in Downloads. The original VM session is saved with that
report retained. See the acceptance record for scoped evidence and the guest-clock
limitation.
The independent `DD84 Studio Installer Baseline 2026-12-10` recovered after its
pre-install Explorer stall, restart and owner sign-in. The exact candidate's first
per-user installation and registered Start launch passed. Native synthetic
edit/cancel/save/reopen, unsaved-note protection, review export, independent
Notepad field inspection and normal exit also passed. The original 10 and working
12 g/s at MAF 2000 Hz were preserved. Resumed checks independently verified
Enterprise Evaluation 26H2 build 26300.9974 x64, disabled reopened Undo at Windows
100%, and the synthetic scanner CSV's numeric/missing/invalid interval values.
The original Windows 125% scale was restored. Only 100%/125% were available at
1024 by 768; 150%/200% and full workspace/keyboard coverage remain open.
After the owner restarted, signed in and finished Edge setup, Settings reported
up-to-date status, successful KB5135566/KB5137299 installation, and About confirmed
build **26300.10248**. The offline saved-file checker recorded baseline hashes
before normal removal, then compared fresh file selections with the downloaded
baseline afterward. Both synthetic project/review files were unchanged. The
downloaded comparison independently reopened in Notepad with matching hashes and
both unchanged statuses. Normal removal cleared the app entry (32 to 31 apps);
direct inspection of the complete user Start Menu Programs directory showed no
DD84 shortcut/folder. At that checkpoint the installer clone was uninstalled, with both files
and reports retained. These results do not qualify every saved-output type.
All 26 local distribution tests passed, including ten checker tests. CI passed
on `2bad3b5`; Windows passed on unchanged attempt 2 after an initial installed
recovery-note timeout whose cause remains unconfirmed. No developer dependencies
or Guest Additions were installed. Candidate runtime, Setup and ZIP bytes are
unchanged.

Studio 0.38.1 added separate Silverado
engine/transmission intake starters and current provider guidance. Its
[acceptance record](STUDIO-0.38.1-ACCEPTANCE.md) records the exact artifacts and
automated checks. Upgrade, preserved project values, native ECM/TCM intake save/reopen,
review protection/export, same-version reinstall, normal removal and portable
launch after removal passed in the Windows guest. Full native acceptance is still
pending. It does not unlock or tune a real vehicle. The earlier
[0.38.0 evidence](STUDIO-0.38.0-ACCEPTANCE.md) remains specific to that version.

Studio 0.38.1 was uninstalled as part of lifecycle acceptance; its extracted
portable copy is retained in the test VM. Studio 0.38.2 was also removed normally
on December 10 after its reinstall/retained-project acceptance checks.
Earlier Studio 0.37.1 evidence is retained
separately.
Its [learning workflow acceptance](STUDIO-0.37.1-ACCEPTANCE.md) records the saved-case
warning fix, comparison-note protection, exact hashes and expanded automated
Windows checks. November 30 [native keyboard, learning-case and upgrade
acceptance](STUDIO-0.37.1-UPGRADE-ACCEPTANCE.md) passed on the exact candidate.
The native CSV recheck, comparison export and source-recomputed reopen also
passed later that day on the development PC.
Clean Windows and public signing remain pending.

December 2 directly verified the guest desktop and `DD84Test` local account.
Windows Update required a restart. A live-snapshot failure then left VirtualBox
in a suspended internal state; after stopping only the stuck test VM process,
an offline disk recovery snapshot completed and the guest returned to the
existing account's sign-in screen. The disk and account were preserved.
Later, both Windows update stages returned to sign-in. After the owner shut down
the guest and `poweroff` was verified, the offline pre-installation baseline
`Pre-Studio-post-update-2026-12-02` was saved successfully. The guest restarted
with the exact candidate and separate synthetic fixtures mounted read-only.
The owner signed in; interactive installation, Start menu launch and synthetic
sample opening passed for 0.37.1. Native sample edit/cancel/save/reopen also
passed: working 12, original 10 and disabled Undo after reopening. Existing-file
replacement was declined through the native warning and canceled without a write.
Guest Settings subsequently verified Windows 11 Enterprise Evaluation 26H2,
26300.9974 x64. Update completion and remaining native workflows are pending.
The exact 0.37.1 installer and ZIP remain unchanged. See the
[clean Windows record](WINDOWS-CLEAN-TEST.md) for the recovery evidence.

The later 0.38.1 per-user upgrade completed, and the Start shortcut displayed
PREVIEW 0.38.1. December 3 rechecked the saved synthetic project: MAF 2000 Hz
original 10, working 12 and +2 (20%). Native ECM intake cancel/save/reopen retained
reported values and unknown controller/platform identities. A synthetic review
note survived Keep editing and exported successfully. Same-version reinstall,
Start launch and saved-project reopening passed, then normal Settings removal
completed. The project, review and intake remained in Documents. Windows Extract
All unpacked the portable ZIP into a new Downloads folder; its executable launched
PREVIEW 0.38.1 and reopened the retained project with its MAF 10 to 12 g/s change.
The retained ECM intake also reopened. A separate TCM starter saved and reopened
through native dialogs with the correct module and unknown identities preserved.
Both module files remain separately listed in Documents.
Independent portable first launch from the pre-Studio baseline, full workspaces,
keyboard/scales, guest hashes, independent review inspection and Start shortcut
removal remain open. See the exact candidate
record for scoped observations; no customer data was used.

The following native-dialog evidence belongs to **0.37.0**, which remains
available separately. It does not automatically qualify the 0.37.1 candidate.
The [installer acceptance](STUDIO-0.37-INSTALLER-ACCEPTANCE.md) records exact
distribution hashes and automated install/reinstall/removal results.
The calibration sample's native
save/cancel/overwrite/reopen and keep-editing paths have passed on the development
PC. [Exact artifact and evidence](STUDIO-0.37-ACCEPTANCE.md).
Measured-case source rechecks, note-only revisions, comparison export and native
save/reopen also passed on this candidate on November 20:
[measured-case acceptance](STUDIO-0.37-MEASURED-ACCEPTANCE.md).
November 21 expanded installed-app workflow checks and verified a keyboard
sample edit with real save/reopen dialogs at 200% Windows display scale:
[workflow acceptance](STUDIO-0.37-WORKFLOW-ACCEPTANCE.md).

## Remaining Windows 11 x64 acceptance

Use a computer or new Windows guest that has not run Studio and has no development
tools. The owner has no second PC; the
[one-computer VM route](WINDOWS-CLEAN-TEST.md) now has VirtualBox installed and
Windows installed. The owner approved Microsoft's evaluation license and
completed local-account setup; the desktop was verified December 2. The recovery
restart was followed by owner sign-in. A powered-off pre-installation baseline
is saved; 0.37.1 installation/first launch and the later 0.38.1 upgrade/launch
passed. Guest edition/build and additional 0.38.1 lifecycle/workflow checks are
recorded above; update completion and remaining workflow acceptance are pending.
Repeat the checks on the exact 0.38.4 files. Keep all earlier results tied to their original packages.
Do not install Node or other development tools to make the test pass.
Manual observations now cover the development PC's Windows 11 Home build 26300
and the isolated Enterprise Evaluation 26H2 build 26300.9974 guest, within their
recorded workflows. Broader supported-OS claims remain pending.

1. Transfer the Setup executable or portable ZIP and its companion `.sha256`.
   Match the exact filename and hash in the candidate's acceptance document.
   Preserve earlier candidates separately; do not substitute a newly built ZIP
   merely because its version label matches.
2. For Setup, close Studio, install for the current account and launch from the
   **DD84 Calibration Studio** Start menu shortcut. For ZIP, use **Extract All**
   to a new folder, keep companion files together and open
   `DD84-Calibration-Studio.exe`. Do not launch directly inside the ZIP.
3. If Windows blocks launch, stop and record the exact message. Do not disable
   protections or bypass a warning to mark the launch test as passed. Signing is
   a separate unresolved distribution gate.
4. Confirm the DD84 logo, green theme and preview version 0.38.4. Open
   **Calibration projects → New sample project**. Change the first MAF value
   from 10 to 12, then Tab away; verify the original remains 10.
5. Choose **Save → Save project copy**, select a new disposable filename, then
   cancel. Confirm the edit stays open. Retry and save to a new test folder.
   Reopen the saved file and confirm 12 remains, original 10 remains, and Undo
   starts empty. These numbers are synthetic test inputs only.
6. Enter a review note and try closing. Choose **Keep editing** and confirm the
   note remains. Save the review separately, then close normally.
7. Record the Windows edition/build, display scale, artifact hash, displayed version,
   launch result, saved filenames and any failure. A successful launch alone does
   not complete the entire workflow checklist. For Setup, also reinstall the same
   candidate, reopen saved work, then uninstall through Windows Settings. Confirm
   the shortcut is removed and the saved project/review files remain usable with
   the portable copy. Test only disposable synthetic work.

Only use synthetic files for acceptance. Keep this test's folder separate from
customer files. A support report needs the exact error, workspace and file type;
do not upload customer tunes or logs automatically.

## Measured CSV import boundary

The current reader accepts up to 32 MiB, 100,000 data rows, 512 columns and
eight million total CSV cells. A file can be within the byte/row limits and still
exceed the cell limit. December 1 private review exercised this limit with a
97,655-row, 89-channel originating-software export. The full export was rejected
at the cell guard; it was retained unchanged and split locally into contiguous
parts of 40,000, 40,000 and 17,655 rows for review. Reconstructing the original
header once plus every data block matched the full export byte-for-byte. Each
part passed the production parser and measurement summarizer. Original offsets,
blank cells and channel definitions were retained without interpolation.

This is development-PC source-reader validation, not packaged native-dialog or
clean-guest acceptance. Splitting is currently an external preparation step,
not an integrated Studio feature. Preserve parent and part fingerprints and
explicit row/time ranges; do not label different parts as before/after tunes.
Private source files, build details and measurement reports remain outside the
repository. No larger-file support or automatic calibration is implied.

## Remaining release work

December 1 distribution review found no published GitHub release in this
repository. The Windows workflow uploads preview build artifacts with 14-day
retention; these are test artifacts, not a durable customer download channel.
No customer download/install acceptance is established by a successful workflow
upload. Final distribution needs a stable delivery URL for the approved signed
installer, portable ZIP and matching checksums, followed by a fresh download test
of those exact bytes. No release was published during this review.

| Gate | Current position | Evidence required to close it |
|---|---|---|
| Calibration sample native file workflow | Passed on the identified development-PC candidate | Retain its exact hashes; rerun affected paths after application changes |
| Measured-case native file workflow | Scoped source rechecks, note editing, case/comparison saves and byte-identical reopening passed | Retain candidate and output hashes; automated Windows coverage now repeats these paths |
| Clean-machine first launch and workflow | Exact 0.38.2 independent installer and portable baseline sample workflows passed; installer Undo, scoped scanner CSV, updated build 26300.10248 and unchanged project/review hashes across removal verified | Remaining native workspaces, other output types, exact signed artifacts and full recorded acceptance |
| Accessibility and display coverage | 0.38.4 adds keyboard checks in eight workspaces at five app zoom levels and two window sizes | Finish manual Windows dialogs, physical display checks and assistive technology testing |
| Every workspace on the final candidate | Expanded automated learning measurements, comparison reopening and independent unsaved-work protection; 0.37.1 native learning-case and CSV recheck/comparison save/reopen passed | Remaining native-dialog/full keyboard paths and clean-environment checks |
| Signing and distribution | Owner chose unsigned preview on December 10; [signing integration prepared](WINDOWS-SIGNING.md), no paid account created | If signing is resumed later: explicit approval, owner identity validation, public signing and acceptance of the signed bytes |
| Customer download delivery | Local candidates and expiring CI preview artifacts; no published GitHub release | Stable approved delivery URL, exact artifact/checksum parity, fresh download and install acceptance |
| Installer lifecycle | Exact 0.38.2 manual reinstall/removal and independent first-install sample passed; updated installer clone removal retained project/review hashes and removed its Start shortcut directory; earlier version-specific upgrade checks retained | Signed-candidate lifecycle, other saved-output types and each subsequent version pair |
| Updating | Manual installer updates. The 0.38.2 to 0.38.3 Windows upgrade preserved saved work, recovery and CSV reports. See the current acceptance record for the next pair | Check each version pair and remaining record types. No automatic updater |
| Controller support | Only defined simulation and supported exported-value drafts are editable | Validated controller/OS definitions, authorized format access, full round-trip/checksum tests and original preservation |
| Physical vehicle writes | Unavailable | Controller-specific bench communication plus interrupted-write/recovery validation before vehicle use |

Keep version-specific notes and hashes with each candidate. A new build must not
inherit an older executable's manual acceptance merely because its version label
is unchanged. Signing or passing a desktop UI test does not enable native tune
writing or automatic learning.
