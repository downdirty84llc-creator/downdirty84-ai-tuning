# Clean Windows acceptance on one computer

## December 16, 2026

### Current 0.38.5 preview

Check the [0.38.5 local hashes](STUDIO-0.38.5-ACCEPTANCE.md) before launch.
The portable guest's title includes **Portable 0.38.4 Clean 2026-12-16**
because the VM was prepared for the previous build. Its second optical drive
now contains **DD84_CHECK_0385**. The synthetic disc remains attached.
The guest was started with clipboard sharing and drag and drop disabled.

1. Without installing Studio, extract the complete ZIP into an empty folder.
   Launch the extracted EXE and confirm **PREVIEW 0.38.5**.
2. Use the mouse to create a sample on the small display. Check that the full edit
   heading and project name are visible below the message. Tab to Project name.
3. Change the first synthetic MAF cell from 10 to 12. Cancel Save and test Keep
   editing, then save. Exit and reopen the saved project from a fresh start.
   Check the heading again and verify the original 10, working 12 and +20%.
4. For an independent first install, use a separate fresh pre-install clone.
   Run the matching Setup, check Start launch and repeat the workflow. Compare
   saved files before and after normal removal. Keep the older guest intact.

### Earlier 0.38.4 installer

The [0.38.4 guest record](STUDIO-0.38.4-ACCEPTANCE.md#clean-windows-installer-test)
documents successful installation, Start launches, native cancellation,
close protection, save, restart, reopen and removal. The retained JSON was
inspected in Notepad. This test also exposed the pointer navigation defect.
The installer session was saved after removal. This guest is a linked clone of the powered-off
`Pre-Studio-post-update-2026-12-02` snapshot. Its window title includes
`0.38.3 Clean 2026-12-16` because that version was current at clone creation.
Verify the mounted volume, installer name and in-app version before testing.
No previous Studio installation or user data should be needed.

Check native keyboard operation after first launch. Open a sample, tab through
the parameter table and verify both the focus outline and the original values.
Try the comparison notes at 175% zoom. At 200% in a small window, return to
Home and navigate the Help table in both directions. Check native file
selection, save, cancel, reopen and normal close using only synthetic data.
The independent 0.38.4 ZIP guest test was deferred when the heading defect
was found. The same untouched portable baseline was selected for 0.38.5.

## December 10, 2026

The exact **0.38.2** candidate passed manual same-version
reinstall, registered Start launch, retained-project reopening and normal removal
in the original guest. All four synthetic Documents files remained visible after
removal. That guest is now uninstalled; the independent portable clone remains
saved. The original guest's saved-output hashes and direct shortcut-directory
inspection remain separate from the completed installer-clone checks below.
Broader workspaces and Windows-scale coverage remain open.
The offline checker on `DD84_CHECK_0382` passed inside
guest Edge for both exact Setup/ZIP hashes. Its downloaded report reopened in
Notepad with both matching results. Start search no longer showed the registered
shortcut; the remaining executable result pointed to the older Downloads portable
copy. The original guest session is saved with the report retained. See the
[December 10 evidence](STUDIO-0.38.2-ACCEPTANCE.md#manual-reinstall-and-removal-december-10).

For the independent first-install check, `DD84 Studio Installer Baseline 2026-12-10`
(`37075a08-3083-4865-a7b2-0dd17c60e76f`) is a full copy of the pre-Studio snapshot,
with an independent base VDI and exact 0.38.2 media mounted read-only. Both earlier
VM sessions are saved. Explorer initially stalled before Studio installation;
save/resume and pause/resume did not clear it. After a stalled normal shutdown
request, only this disposable clone was reset. The owner signed in again and
Explorer responded. The exact Setup then completed its first per-user installation
without observed elevation. Its registered Start shortcut launched the branded
**PREVIEW 0.38.2** home. Synthetic edit (10 to 12, original preserved), canceled
save, verified save/reopen, review-note close protection, verified review export
and normal exit passed. Notepad independently showed the exported `vm` note and
2000 Hz 10-to-12 g/s change with simulation-only draft status. Both Documents
files remained visible. No development tools, Guest Additions, customer files or
physical interfaces were introduced. Resumed checks independently verified
Enterprise Evaluation 26H2 build 26300.9974 x64, reopened values and disabled Undo
at Windows 100%, and the synthetic scanner CSV's numeric/missing/invalid interval
values. The original Windows scale was 125% and was restored after testing 100%.
Only 100%/125% were available at 1024 by 768; 150%/200% and all-workspace coverage
remain open. After owner restart/sign-in and Edge setup, Windows reported
**You're up to date**, successful KB5135566/KB5137299 installation, and About
confirmed build **26300.10248**. The offline saved-file checker recorded a
baseline before normal uninstall. After removal, a fresh selection of the two
Documents files matched the downloaded baseline byte-for-byte; its comparison
report reopened in Notepad with both unchanged results. The installed-app entry
disappeared (32 to 31 apps), and direct Explorer inspection of the complete user
Start Menu Programs directory found no DD84 shortcut/folder. The installer clone
is now uninstalled, with both outputs and reports retained. This does not hash
the original guest's four outputs. All 26 local distribution tests passed.
CI passed on `2bad3b5`; Windows passed on unchanged attempt 2 after an initial
installed recovery-note timeout whose cause remains unconfirmed. Control-tool
interruptions did not establish a Studio defect. See the
[first-install evidence](STUDIO-0.38.2-ACCEPTANCE.md#independent-installer-baseline-checks-december-10).

December 9: independent portable **0.38.2** first launch passed in
a full clone of the pre-Studio baseline, with no prior Studio installation or
development tools added to that clone. Native synthetic edit, canceled save,
save/reopen, empty Undo after reopening, review-note close protection, review
export and normal exit passed. Notepad independently displayed the new review's
synthetic 10-to-12 g/s change and `vm` note. Settings verified Enterprise Evaluation
26H2, build 26300.9974, x64. Guest hashes, updates, Windows scales, broader
workspaces and exact-candidate manual installer lifecycle checks remain open.
See the [December 9 evidence](STUDIO-0.38.2-ACCEPTANCE.md#independent-portable-baseline-checks-december-9).

December 7 installed-guest record: the exact 0.38.2 candidate is installed for
`DD84Test`; its Start shortcut launched the branded 0.38.2 home and the native
picker reopened the retained synthetic project with MAF 2000 Hz 10 to 12 g/s.
The read-only installer media is now `DD84_STUDIO_0382`. This was an existing
test environment, not a restored clean baseline. Full acceptance remains open;
see [0.38.2 evidence](STUDIO-0.38.2-ACCEPTANCE.md). Earlier observations follow.

The owner has one Windows 11 Home PC. Oracle
VirtualBox is installed, and the isolated Windows guest reached its desktop
after the owner signed in. Settings verified `DD84Test` as a local account.
Windows Update reported a required restart; both update stages subsequently
returned to sign-in. The owner shut down the guest, and its `poweroff` state
was verified before saving a pre-installation baseline. After the owner's next
sign-in, Studio 0.37.1 installed interactively and launched from its Start menu
shortcut. The green DD84 home and six-parameter synthetic sample were observed;
a working-value edit from 10 to 12 was accepted. Canceling the native save kept
the project open; a subsequent save reported verified file contents. Reopening
`Documents/DD84-project.json` showed working 12, original 10, change +2 (20%)
and disabled Undo. Saving toward that existing filename displayed Windows'
replacement confirmation; choosing No returned to the picker, then Cancel
returned to Studio with an explicit no-write result. Full clean-guest acceptance is
not complete. A later interactive per-user upgrade to **0.38.1** completed and
the Start menu shortcut launched the branded home showing PREVIEW 0.38.1.
The pre-upgrade project values were rechecked December 3: original 10, working
12, difference +2 (20%) at 2000 Hz. Native ECM intake cancel/save/reopen, review
note protection/export, same-version reinstall, and Settings removal passed.
All three saved files remained in Documents after removal. Windows Extract All
unpacked the portable ZIP into a new local folder and its executable launched
PREVIEW 0.38.1. It reopened the retained project and ECM intake. A separate TCM
starter saved and reopened with its module and unknown identities retained.
Independent portable first launch from the clean baseline and
full workspace/keyboard/scaling coverage remain open. See
[0.38.1 evidence](STUDIO-0.38.1-ACCEPTANCE.md).

The offline baseline `Pre-Studio-post-update-2026-12-02`
(`1921b3e6-b85d-4a22-b0f5-e4f1e3061d55`) completed successfully. Read-only virtual
DVDs initially contained the exact Studio 0.37.1 preview and separate synthetic
fixtures. The installer DVD now contains exact host-hash-verified 0.38.1 artifacts;
the earlier media and 0.37.1 records remain separately preserved.
The Windows installation ISO was replaced in the virtual drive, not deleted.
The guest restarted successfully and the owner signed in. Its installed
edition/build was verified December 3 in Settings: Windows 11 Enterprise
Evaluation 26H2, build 26300.9974, x64. Post-login update completion remains
unverified; Settings Home showed No internet. The snapshot itself is not evidence
that any Studio acceptance check passed. Local
proof is in `pre-studio-baseline-2026-12-02.json`.

The December 2 live snapshot attempt failed with
`VERR_VM_UNEXPECTED_UNSTABLE_STATE`. The guest remained in an internal suspended
state; normal resume and power-off also failed. Only the identified test VM
process was stopped. An offline disk snapshot,
`Desktop-disk-recovery-2026-12-02`
(`9414a0eb-a6c8-4a0d-9ec3-530f2a4e58cd`), then completed successfully, and the
guest restarted to the existing `DD84Test` password screen. Owner sign-in was
required again. The disk was preserved rather than rolled back to first-run
setup. The snapshot is a recovery point, not a completed clean acceptance
baseline. Guest build, update completion and Studio tests were unverified at
that recovery checkpoint; later observations are recorded above.
Use a powered-off snapshot for the next baseline; do not repeat the failed
live-snapshot operation on this VM. Local failure logs and the December 2
checkpoint are retained alongside the preparation evidence. A later ordinary
Windows update restart stalled at 27 percent, then resumed after one successful
VM pause/resume cycle. The log records a guest-initiated reset, and both update
stages returned to sign-in. No forced reset or power-off was used in that update
attempt. This observation does not establish the cause of the stall or prove
that Windows is fully up to date. The later offline baseline above supersedes
this recovery point for forthcoming first-installation tests.

December 1 verification found a running guest with a black display after the
owner reported desktop readiness. Wake input, guest Ctrl+Alt+Delete, one
pause/resume and an ACPI shutdown request did not restore a visible Windows
screen. A separate recovery snapshot preserved the current state before one
guest-only reset. Windows then visibly returned to the Microsoft work-or-school
account setup screen. The VM was left open and maximized for the owner. No host
restart, protection change or Studio guest installation occurred. Do not mark
desktop readiness or clean-machine tests passed from the owner's earlier reply.

In a later December 1 attempt, the owner reported having no work/school account.
The setup screen did not advance through automated mouse or keyboard input.
Another recovery snapshot, `Before-3CPU-setup-recovery-2026-12-01`, was retained
before a guest-only power cycle and a reversible change from four to three
virtual CPUs. Windows returned to region selection, but automated confirmation
still did not advance it. Subsequent inspection found work-or-school sign-in.
The built-in `Sign-in options > Domain join instead` path was then verified
to open local-account setup in this evaluation image. The username `DD84Test`
was entered and verified using VirtualBox's Soft Keyboard. At that checkpoint,
Windows awaited owner-entered password confirmation and recovery answers;
account completion and desktop readiness had not been verified. Short input
batches worked after two computer-control connection resets. This does not establish a cause or fix
for the earlier guest/input stalls. The VM is currently running with three CPUs;
no host or guest security protections were changed. At that earlier checkpoint,
no Studio guest acceptance check had passed.

A new Windows 11 x64 guest can test first installation and missing dependencies.
It cannot qualify different physical hardware, USB/CAN or every display/GPU.
The host is Windows 11 Home 10.0.26300 with about 31.5 GiB RAM. Earlier host
queries returned conflicting virtualization indicators. Actual VM boot now
establishes that the installed VirtualBox native-API execution engine works on
this host; it does not establish Studio acceptance in the guest.

## Executed preparation, November 30

- Installed Oracle VirtualBox 7.2.22 r175245 after owner authorization and UAC
  approval. The official installer checksum and Oracle Authenticode signature
  were verified. MSI completed with exit 0 and did not request a restart.
- Installed only the base application. No Extension Pack, host USB capture
  driver, bridged/host-only network driver or Python integration was installed.
- Created **DD84 Studio Clean Windows 11**: four CPUs, 8 GiB RAM, a new 80 GiB
  dynamic disk, EFI Secure Boot and TPM 2.0. NAT has no port forwards; shared
  clipboard, drag-and-drop and host shared folders remain disabled.
- Enabled an emulated USB tablet/OHCI controller for accurate guest pointing.
  There are no host USB filters or attached physical USB devices. No vehicle
  interface, board or customer data was transferred.
- Downloaded Microsoft's English x64 Windows 11 Enterprise evaluation ISO.
  The original download record labels the media 26H2/build 26300.9457; the
  serviced guest build was subsequently verified as 26300.9974. Its
  8,225,329,152 bytes have SHA-256
  `bc3f24086ebadc94489066b5ad78089e2cf5c3491e90e790bb81a2b199c10e38`,
  matching Microsoft's published checksum. Attached the exact unsigned Studio
  candidate and checksums on separate read-only virtual optical media.
- Accepted Microsoft's displayed evaluation license after the owner's
  action-time approval and installed onto the new empty virtual disk. Windows
  completed region/keyboard selection and reached the work-or-school sign-in
  screen. The owner later completed local-account setup; the desktop was
  directly verified December 2. A later offline pre-installation baseline was
  saved as described above. The subsequent Studio installation and first launch
  passed as recorded at the top of this document.
- Preserved a recovery snapshot when installation stalled at 42 percent.
  Snapshot completion resumed activity; a later first-start stall recovered
  after one VM pause/resume and Windows' recovery-update flow. This snapshot
  is not a clean acceptance baseline. CPU count was four at that checkpoint;
  the later December 1 recovery attempt uses three as recorded above.

The additional December 1 recovery snapshot is named
`Before-guest-black-screen-recovery-2026-12-01`. It preserves the stalled guest,
not a clean acceptance baseline. Exact local checkpoint and recovery details are
recorded in `checkpoint-2026-12-01.json` alongside the preparation evidence.

No host reboot or security-protection change was performed. Local preparation
proof, installer log, ISO checksum proof and VM configuration are retained under
`c/outputs/studio-release-2026-11-30/clean-windows-prep/`.

## Environment to prepare

Use Oracle VirtualBox's GPLv3 **Platform Package**, with a new Windows 11
Enterprise **90-day evaluation** guest from Microsoft. The separately licensed
Extension Pack is unnecessary for this software-only test. The owner completes
Microsoft registration and accepts the applicable evaluation terms directly.
Use the guest only within those terms and the evaluation period.

Suggested allocation: 8 GiB RAM, 4 virtual CPUs, 80 GiB dynamic virtual disk,
UEFI/TPM 2.0 and NAT networking. Verify guest boot support against the installed
hypervisor version. Install Windows into a new virtual disk, never over the host
OS. Schedule any administrator installation/reboot before installing host drivers.
Do not disable Windows protections or change firmware to force the test to pass.
The base hypervisor and Windows installation are complete as recorded above;
the evaluation guest's account setup and desktop have been verified, and an
offline pre-installation baseline is saved. The installed guest build and scoped
Studio workflows are verified above. Update completion is now confirmed in the
independent installer clone; full acceptance remains pending.

## Test sequence

1. Complete normal guest setup/updates. Record Windows edition/build and security
   settings. Do not install Node, Git, Python, developer dependencies or a
   preconfigured Windows development image. Shut the guest down normally and
   take an offline clean snapshot. A recovery snapshot from an interrupted
   session does not establish a completed acceptance baseline.
2. Transfer only the exact candidate Setup, ZIP, checksum files and manifest.
   Compare SHA-256 using `Get-FileHash -Algorithm SHA256 -LiteralPath <filename>`
   or the [offline artifact checker](../tools/studio-installer/README.md#offline-file-integrity-check)
   generated from that exact candidate's manifest. The checker hashes only the
   two selected release files; preserve its report and check output files separately.
   For the signed candidate, download inside the guest through the intended
   customer delivery URL, verify its publisher/signature, and record Windows
   reputation warnings. Do not bypass a warning to record a pass.
3. Follow the [release handoff](WINDOWS-RELEASE-HANDOFF.md): interactive install,
   Start menu launch, synthetic edit, cancel/save/overwrite/reopen, review export,
   keep-editing on close, same-version reinstall and Windows Settings removal.
   Verify saved work survives removal and reopens in the portable copy.
4. Reset to the clean snapshot for an independent portable ZIP first launch.
   Test keyboard-only use and 100%, 150%, 200% Windows display scales separately.
   A successful sample does not qualify every workspace.
5. Retain the completed record and synthetic files outside the VM before reset.
   Repeat affected checks after changing or signing the candidate.

## Acceptance record

Record only observed results. The guest's installed **0.38.1** was removed through
Settings after upgrade/reinstall testing. The same version's extracted portable
copy now launches from `C:\Users\DD84Test\Downloads\New folder`. The earlier
sample edit/overwrite-refusal result below remains specific to 0.37.1. December 2
mouse testing stopped on concurrent owner input; December 3 testing resumed.
VirtualBox has intermittent input/display delay and its log records guest-clock
catch-up failures. A normal pause/resume completed during this test; no host
security settings changed. This is an environment observation, not a diagnosed
Studio defect. Do not treat delayed or unobserved interactions as passes.

| Record | Result |
|---|---|
| Date/tester, guest edition/build, VM version, clean snapshot | December 3, Codex via native UI; Enterprise Evaluation 26H2, 26300.9974 x64; VirtualBox 7.2.22; offline pre-Studio baseline above |
| Setup/ZIP filenames and SHA-256, runtime ASAR hash | Exact 0.38.1 host hashes rechecked against acceptance record; guest-side hashes pending |
| Signature, publisher, first-download warning | Not run |
| Interactive install and Start menu launch | Passed for exact unsigned 0.37.1 preview; DD84 home rendered |
| 0.37.1 to 0.38.1 upgrade and Start menu launch | Passed; Setup completion and PREVIEW 0.38.1 home observed |
| Reopen pre-upgrade sample in 0.38.1 | Passed: original 10, working 12, +2 (20%) at 2000 Hz; visible other MAF rows unchanged |
| 0.38.1 native ECM/TCM intake save/reopen | ECM passed: Keep editing, cancel without write, save and native reopen. Portable TCM starter/Keep current/save/reopen also passed. Separate filenames and reported fields/unknown identities retained |
| Edit/cancel/save/overwrite/reopen, originals preserved | Passed for synthetic sample: working 12 and original 10 preserved, Undo disabled after reopen; overwrite warning appeared and No/Cancel returned without writing. Actual replacement was not performed. |
| 0.38.1 review export, keep-editing on close | Passed: synthetic note vm test retained; export reported verified contents; clean close; independent review inspection pending |
| 0.38.1 reinstall, Settings removal, saved-file preservation | Reinstall/Start launch/project reopening passed; Settings removal completed; three Documents files retained. Start shortcut removal pending |
| Portable extraction/launch after uninstall | Passed: Extract All into fresh Downloads/New folder; companion files present; PREVIEW 0.38.1 home rendered; retained project reopened with one MAF 2000 Hz change, 10 to 12 g/s and originals preserved; retained ECM intake reopened |
| Portable first launch from clean snapshot | Not run |
| Keyboard-only use and each Windows display scale | Not run |
| Exact failures, saved filenames and output hashes | Intermittent VM input/display delay; no Studio regression established in completed paths. Documents/DD84-project.json, DD84-review-draft.json, DD84-vehicle-intake-ECM.json retained; separate DD84-vehicle-intake-TCM.json saved; output hashes pending |

## Primary references checked November 21

- [Oracle Windows host support and installation](https://docs.oracle.com/en/virtualization/virtualbox/7.2/user/installation.html)
- [Platform Package licensing and optional Extension Pack](https://docs.oracle.com/en/virtualization/virtualbox/7.2/user/Introduction.html)
- [Microsoft Windows 11 Enterprise evaluation](https://www.microsoft.com/en-us/evalcenter/evaluate-windows-11-enterprise)

November 30 ISO verification used Microsoft's
[evaluation download](https://www.microsoft.com/en-us/evalcenter/download-windows-11-enterprise)
and [published evaluation ISO checksums](https://support.microsoft.com/en-us/servicing/os/windows/docs/2026/09/verify-the-authenticity-of-a-windows-11-enterprise-evaluation-iso-file).
