# Studio 0.38.3 save-state repair

Prepared December 10, 2026. This candidate remains an unsigned preview. The
previous 0.38.2 artifact hashes and VM observations remain in their own record.
The owner chose to keep the unsigned preview on December 10; no paid signing
account, subscription or identity verification will be started under this decision.

## Problem and repair

Manual testing of the exact 0.38.2 portable build in the updated installer clone
saved and reopened a full log review and a 0-to-1-second RPM segment. Source
fingerprint checks and recalculation passed, but closing still showed an unsaved
warning. Inspection found that log, file-pair and detailed-difference UI handlers
never cleared their unsaved flags after a confirmed save.

0.38.3 clears only the record whose native save completed, and only if its inputs
have not changed during saving. Full-log review choices and segment notes have
separate save states. Saving or reopening one does not clear unsaved changes in
the other. A saved review or segment becomes clean only after its matching CSV
fingerprint is verified and its derived data is recomputed. Canceled, failed,
busy and superseded saves retain unsaved-work protection. Browser-only downloads
remain unconfirmed. Native file formats, hardware and vehicle permissions are
unchanged.

## Validation

- 282/282 Studio tests passed locally after the repair.
- The dedicated native save-state test passed 34 assertions against the source
  app plus actual normal window closing, with no page errors. It verifies real
  IPC writes and complete JSON contents in an isolated profile using synthetic
  inputs. Only destination dialogs are controlled.
- Its negative control against the unchanged exact 0.38.2 package reproduced the
  permanent unsaved flag after a successful file-pair save. This is an expected
  regression-test failure, not a passing 0.38.2 acceptance result.
- CI now runs the new checks against both the packaged executable and installed
  application, retaining their scoped proof reports.

## Exact local candidate

Product source: `27ed0c06a00d6fd6c54d7b179766ae580f35cfab`, clean working tree at
packaging. The follow-up test-only commit `dfde294f6503c8445a036cbac639e166ffeab595`
removes an obsolete discard-dialog expectation after a successful pair save.
It does not alter the product or distribution bytes.

| Artifact | Bytes | SHA-256 |
| --- | ---: | --- |
| Windows x64 preview Setup | 110935179 | `ad5edad4f34812a2c169c70586a6584eb8c54df58c1f9d80fba7651e97d18155` |
| Windows x64 portable preview ZIP | 154945953 | `7b493675923e1a9b33f21371f054d587d1e96fe9f0d41e4058cbd8c3d77a707a` |

The application ASAR is
`fa33200325a60ce2e844906cc64b68b208ff91f760338becf7a39a62871b6da1`.
The distribution manifest is
`8d4bd1b2df85fc61412a7f3e29200b2374402ffef800830c4a980cdd66c35d79`.
The installer is `NotSigned`, as requested. Artifacts are under
`products/dd84-desktop/dist/installer-0.38.3`; prior candidates were preserved.

## Completed candidate checks

- Package verification matched all 77 application files against source, found
  no unexpected application files and loaded the native serial binding. It did
  not access hardware.
- Packaged and installed save-state tests each passed all 34 assertions, complete
  JSON comparisons and actual normal window closing. Their proof reports bind to
  the ASAR hash above; neither had page errors.
- Packaged native recovery, measured-case and other workspace workflows passed,
  including abrupt process exit/recovery, file-pair re-verification, difference
  reports, log/segment save/reopen, wrong-CSV rejection, readable-draft editing,
  read-only unverified Holley values and software bench rehearsal.
- Packaged and installed learning tests passed cancellation/failure protection,
  edits during saves, comparison reopening and unchanged source bytes.
- Automated lifecycle acceptance verified all 86 extracted ZIP and installed
  payload files; install, same-version reinstall, Start shortcut target/icon and
  removal, running-app protection, a synthetic downgrade guard, rejected
  application-data deletion and preservation of unknown saved files passed.
  This is a development-host test, not clean-machine acceptance or a real
  cross-version migration test.
- All 26 distribution-policy, offline checker and signing tests passed. Root,
  desktop and installer-tool dependency audits each reported zero vulnerabilities.
- Commit `dfde294` passed [CI](https://github.com/downdirty84llc-creator/downdirty84-ai-tuning/actions/runs/48589259911)
  and [Windows acceptance](https://github.com/downdirty84llc-creator/downdirty84-ai-tuning/actions/runs/48589259993)
  on their first attempt, including the installed save-state checks and uploaded
  distribution/proof artifacts. Independent CI builds must be checked against
  their own manifests; they are not claimed byte-identical to this local build.

The initial native-workflow run on this product failed because its old one-shot
dialog handler expected a discard prompt after a saved pair reopened. With the
repair there is no prompt, so that handler incorrectly tried to accept the next
log dialog twice. The test-only follow-up removes that obsolete expectation;
the dedicated 34-check regression still asserts saved-pair reopening is clean.
The full unchanged product then passed. The earlier 0.38.2 five-second recovery
note timeout remains a separate observation with an unconfirmed cause.

Local proof copies are retained in
`c/outputs/studio-release-2026-12-10/0.38.3/`, including package, native, learning,
save-state, installed save-state, installer and manual VM records. These contain
only synthetic test evidence.

## Manual updated-VM confirmation

The existing installer clone was reused after 0.38.2 removal; it was not restored
to a pristine snapshot. It still has no development dependencies, Guest Additions
or shared folders. Its previously verified Windows 11 Enterprise Evaluation
26H2 build is 26300.10248, with Windows scale 125%, guest resolution 1024x768
and Studio view size 100%. Guest clock timestamps remain unreliable.

The new local candidate was mounted read-only as `DD84_CHECK_0383`. Its branded
0.38.3 wizard completed a per-user installation for DD84Test without elevation.
The registered Start menu shortcut launched **PREVIEW 0.38.3**. The native picker
imported `D:\learning-before.csv`; the native save dialog wrote a new
`Downloads\DD84-log-inspection.json`, leaving prior Documents evidence separate.
Studio reported **File contents verified**. Reopening that new report through
the native picker and confirming restore verified its CSV fingerprint and
recomputed measurements. Closing the window then exited normally with no
unsaved-work warning. Explorer returned and the Studio taskbar window disappeared.
This confirms the affected full-review workflow manually; segment and comparison
save protection have automated candidate coverage, not a new full manual pass.
Studio 0.38.3 remains installed in this VM, closed, with its saved report retained.

## Remaining scope

The owner deferred signing; no paid account or identity submission was started.
Fresh customer-download acceptance, remaining native workspace/keyboard paths,
additional Windows display configurations, clean-baseline coverage for these
exact new bytes and real cross-version migration remain open. Local files and
expiring CI artifacts are not a durable public customer delivery channel.
No final release was published. Native HPT/Holley writing, automatic learning,
GM unlock/flash and physical vehicle qualification remain unavailable.
