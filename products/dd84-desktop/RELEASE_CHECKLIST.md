# Windows preview release acceptance

**0.38.5 unsigned Windows preview** · December 16, 2026. Final acceptance remains open.

For 0.38.5, use the mouse to open a sample, then open a saved project in a fresh session. At 1024 × 768, confirm the entire edit heading appears below the status message on both paths. Repeat with keyboard navigation. In Tune comparisons, tab from the vehicle field into the build notes at 175% zoom. Return to Home in the smallest window at 200%. Confirm that each focused item stays visible and that Tab and Shift+Tab still preserve edited values. Repeat against the installer and the extracted ZIP. Use synthetic projects only.

0.37.1 clears the learning-case unsaved warning only after a verified save with no newer edits or pending attachment note. Unsaved comparison notes and setup evidence remain protected when replacing a case. Exact-candidate Windows acceptance is recorded separately.

0.37.0 adds opt-in local calibration project recovery and separate saved-work tracking for project values, review notes and comparison notes. Windows persists a validated, flushed and verified copy to a fixed application-data file; browser previews use a strict IndexedDB transaction. Restore is explicit and resets undo/source verification. The last stored copy is not a guarantee against power loss or drive failure; normal backups are still required. Native HPT/Holley writing, HPL decoding, autonomous learning and vehicle flashing remain unavailable. Windows packaging and native acceptance are recorded separately for the exact built candidate; earlier native checks do not automatically certify the latest release.

## Remaining release priorities

1. Complete clean Windows x64 acceptance of the identified candidate, including manual save/cancel/overwrite dialogs, keyboard navigation, OS display scaling and extraction/removal. The automated packaged GUI test controls destination selection and does not satisfy these manual gates.
2. Select supported Windows versions and a signing/distribution approach; obtain any required account or purchase approval before enrollment. Keep unsigned builds labeled development previews until a signed release passes download/install testing.
3. Ship capabilities with explicit support boundaries. Native HPT/Holley decoding/editing and vehicle writes require validated controller definitions, round-trip/checksum tests and bench interruption/recovery evidence. They are not unlocked by recovery or CSV comparisons.

This record distinguishes tests of the current source from historical native checks. A historical pass is not a claim that every workflow was retested in the latest executable. Customer files and machine-specific evidence paths stay outside the repository.

## Evidence already recorded

| Scope | Result | Boundary |
|---|---|---|
| Project recovery and save-state protection, 0.37.0 | 271 desktop tests, 69 browser/workspace checks and the production build passed. Recovery opt-in, explicit restore/discard, originals, source-recheck reset, generation conflicts, storage failures, invalid-record preservation and pending-save/replacement races covered. Dependency audit reported zero vulnerabilities | Recovery contains only committed project values and the project review note; it does not cover other workspaces, native source bytes, comparison notes, undo history or uncommitted cell text. No upload or vehicle access |
| Packaged Windows automation, 0.37.0 | Single-instance behavior, incremental recovery, forced process-tree termination and explicit restore passed. Real project/review writes matched complete expected contents; project resave was byte-identical. App zoom 100/125/150/200%, minimum 700×550 window, keyboard focus and unchanged package hash checked | Synthetic data in a unique profile on the development PC, with system Node removed from PATH. The native destination picker was controlled by the test. This is not manual-dialog, OS display-scaling or clean-machine acceptance. Final exact-candidate evidence belongs in its package/native verification records |
| Saved case comparison, 0.36.0 | 259 desktop tests and 64 browser/workspace checks passed. Full exports, canonical fingerprints, source/channel identities, missing/zero values, retained checks, note-only changes, search/pagination, stale file reads, pending-edit guards, scoped customer/shop references and mobile layout verified. Packaged runtime saves and reopens the complete comparison | Synthetic browser cases; no production writes or measurement authentication. Display filters do not reduce exported evidence. Native GUI and clean-machine acceptance remain separate |
| Saved job follow-up, 0.35.0 | 250 desktop tests, 6 handoff validation tests and 58 browser/workspace checks passed. Covers exact job/case identities, customer/shop endpoints, dirty-case choices, follow-up notes, denied/failed reads, late responses, editing during loading, cancellation, pending-save protection and late local imports | Synthetic authenticated browser fixtures; no production job writes. Source files are not reverified by opening a snapshot. Offline Windows uses JSON files, not job accounts. Native GUI and clean-machine acceptance remain separate |
| Printable case reports, 0.34.0 | 250 desktop tests and 51 browser/workspace checks passed. Full normalized case fingerprints, all channel statistics, retained checks, pending-edit gates, mobile layout, focus restoration and private-note exclusion verified. Nine private reviews remain unchanged; a 162-source-channel report renders completely. Packaged runtime evidence includes printableCasePreservesEvidence | Automated Chromium PDF generation and packaged non-GUI runtime checks do not establish native printer completion, user-selected PDF saving or clean-machine acceptance. Reports do not authenticate measurements or approve tuning |
| Measured channel explorer, 0.33.0 | 245 desktop tests and 46 browser/workspace checks passed. Search, exact units, statistic direction, numeric coverage, keyboard inspection, mobile layout and customer/shop snapshots preserve the complete case. Nine private reviews retain every non-time channel and statistic | Display filters do not change evidence, verify sensors, infer gains or enable learning. Packaged runtime checks are separate from native GUI and clean-machine acceptance |
| Resume measured reviews, 0.32.0 | 238 desktop tests and 40 browser/workspace checks passed. Saved windows, four filters, tune bindings and the full case survive resume/rebuild; changed sources, altered summaries, delayed reads and replacement cases are covered | Resuming checks CSV reproducibility, not native tune bytes, sensor accuracy or physical tune association. No automated learning or ECU writes. Native GUI and clean-machine acceptance are separate |
| Saved outcome updates, 0.31.0 | 232 desktop tests and 34 browser/workspace checks passed. Outcome edits preserve both source summaries, tune bindings, filters and deltas; partial rebuilds require missing saved CSVs or explicit removal. Desktop/mobile save-reopen and pending-edit guards passed | Operator notes remain unverified. No raw evidence upload, automatic learning, calibration approval or ECU writing. Native GUI and clean-machine acceptance are separate checks |
| Selected-channel check evidence, 0.27.0 | 200 desktop tests passed; desktop dependency audit reported zero vulnerabilities. Covers unknown/partial/complete checks, explicit failure/inconclusive outcomes, strict dates/types/bounds, exact CSV/tune/channel binding, snapshots, malformed/promoted/retargeted records, recomputation and V1–V4 migration | Records remain operator statements. A complete reported pass never validates a sensor or enables learning |
| Browser check-record workflow, 0.27.0 | Source gate, disabled controls before selection, partial/complete outcome display, literal markup, V4 migration, invalid-record preservation, forged-review recomputation and edit/channel/stage/source/range handling passed. Both complete saved V5 reports matched the expected fixture byte for byte; no console errors observed | Synthetic fixtures on the development PC. Native GUI, clean-machine and comprehensive acceptance remain pending |
| Per-run setup review, 0.26.0 | 187 desktop tests passed; desktop dependency audit reported zero vulnerabilities. Covers unknown/mixed/identical setup, strict types and bounds, required source notes, source bindings, snapshots, incomplete/promoted-record rejection, recomputation and V1–V3 migration | Operator notes are unverified. Equality does not establish matched conditions, accurate sensors or learning readiness |
| Browser setup review, 0.26.0 | Source gate, source-note requirement, mixed field statuses, literal markup display, V3 migration with retained band, invalid-record preservation, forged-result recomputation and stage/source/range/edit invalidation passed. Two complete saved V4 reports matched the expected fixture byte for byte; no console errors observed | Synthetic fixtures on the development PC. Native GUI, clean-machine and comprehensive acceptance remain pending |
| Recorded-row band review, 0.25.0 | 175 desktop tests passed. Covers inclusive same-row filtering, exact exclusion accounting, missing/nonnumeric target values, sparse overlapping ranges, duplicate timestamps, point/empty windows, strict parsing, unit/selection checks, 100,000-row limits, source-recomputed reopening, nested snapshots and V1/V2 migration | Synthetic data only. CSV rows do not establish simultaneous acquisition, steady state, matched conditions or improvement. Native UI and clean-machine acceptance remain pending |
| Browser band review, 0.25.0 | Source-check gate, renamed CSV recheck, V2 upgrade without a band, expected row counts/ranges, band and stage invalidation, rejected-unit preservation, reversed/empty bands and forged-result recomputation passed. Both downloaded reports matched the complete expected V3 fixture byte for byte; no console errors observed | Synthetic fixtures on the development PC. No native GUI, clean-machine or physical vehicle acceptance is claimed |
| Dependency maintenance, 0.25.0 | Updated Electron to 44.9.3 and transitive packaging dependency undici to 7.30.1; dependency audit reported zero vulnerabilities after the update | Audit result at check time; packaged runtime validation is a separate check |
| Operating-context review, 0.24.0 | 163 desktop tests passed; dependency audit reported no vulnerabilities. Covers inclusive counts, overlapping/disjoint/point ranges, range gaps, missing selections, unit mismatches, empty windows, duplicate timestamps, strict numeric parsing, 100,000-row bounds and V1 comparison migration | Synthetic fixtures only. Independent range overlap does not establish simultaneous coverage, matched conditions, validated sensors or improvement. Native UI and clean-machine acceptance remain pending |
| Browser operating-context review, 0.24.0 | Source gating, renamed-source recheck, V1 upgrade, four context statuses, stale result/note clearing and forged-context recomputation passed; both complete saved reports matched the expected V2 report byte for byte; no console errors observed | Synthetic data on the development PC; no native UI or clean-machine acceptance claim |
| Independent log-window comparison, 0.23.0 | 150 desktop tests passed; dependency audit reported no vulnerabilities. Covers exact case/source binding, two inclusive windows, empty/missing/nonnumeric readings, duplicate timestamps, unit mismatch, stage order, asynchronous snapshots and source-recomputed reopening | Synthetic fixtures only. Windows remain independent and are not matched for operating conditions. Native UI and clean-machine acceptance for this release remain pending |
| Browser log-window comparison, 0.23.0 | Source-check gate, unit-mismatch rejection, inclusive-window counts, empty/missing-only windows, note/result invalidation, mismatched-case rejection, source-recomputed reopening and byte-identical resave passed; no console errors observed | Synthetic CSVs on the development PC. Full saved report matched the expected object; this is not native Windows or clean-machine acceptance |
| Learning-case CSV evidence, 0.22.0 | 140 desktop tests passed; dependency audit reported no vulnerabilities. Covers exact tune association, duplicate-stage rejection, after-final identity, invalidated references, V1 upgrade, V2 save validation, source rechecks and rejected forged session receipts | Synthetic fixtures only. CSV hashes do not authenticate a tune association, native HPL export origin, sensors or performance; learning remains disabled. Interactive clean-machine and native-dialog acceptance for this candidate are incomplete |
| Adjustable view and verified packaging, 0.21.0 | 130 desktop tests passed; no reported dependency vulnerabilities; native view-size/navigation/save checks and complete sample-file comparison passed | Packaged runtime also passed with system Node excluded. These are development-PC checks, not clean-machine or OS scaling acceptance; see the scoped record below |
| Confirmed JSON saving, 0.20.0 | 123 desktop tests passed; no reported dependency vulnerabilities; 7 native observations and 3 complete saved-file comparisons passed | Automated fault injection covers disk-full/locked files, write/flush/verification/rename failures, changed destinations, save concurrency and close races. Native sample, backup and log saves checked on the development PC; remaining export panels share the bridge but were not all exercised natively in this release |
| Desktop automated suite and dependency audit, 0.19.2 | 105 tests passed; no reported vulnerabilities | Adds close-dialog state tests for keep, duplicate requests, one-use explicit discard, failure and destroyed windows; native focus checked separately |
| Native close-dialog focus, 0.19.2 | Enter and Escape retain edits and restore visible focus; subsequent Tab and native save passed | Synthetic sample on the development PC at captured 1189×845 and 701×545 sizes; complete saved project checked against the expected sample and changed name. System display scaling and clean-machine acceptance remain pending |
| Desktop automated suite and dependency audit, 0.19.1 | 100 tests passed; no reported vulnerabilities | Existing data/model/parser/board-mock suite; native keyboard behavior checked separately below |
| Native navigation and numeric keyboard editing, 0.19.1 | 9 observed UI checks and 2 saved-file checks passed | Packaged preview on the existing development PC, synthetic data only; captures at 1189×845 and 695×845. Minimum-height layout, Windows display scaling and clean-machine acceptance remain pending |
| Desktop automated suite, 0.19.0 | 100 tests passed | Atomic curve/map range operations, stale/forged previews, signed/zero values, full 4,096-cell table, fixed axes, originals and read-only protection |
| Browser workflow, 0.19.0 | Curve percent, map add/set, preview invalidation, whole-range rejection, one-step undo, labeled real-draft ranges and simulation save/reopen passed | Synthetic fixtures; both saved project types exactly match independently assembled expected values; fresh-origin stylesheet verified |
| Desktop dependency audit, 0.19.0 | No reported vulnerabilities | Audit result at check time |
| Native Windows UI, 0.19.0 | Core draft workflow passed: native import, labeled range preview/apply, one-step Undo, note rejection, save cancellation/retry, save/reopen, original backup, review export, overwrite cancellation and default keep-editing close guard | Candidate `1ade437`; synthetic fixtures on Windows 11 Home build 26300; saved project/backup/review contents verified. Read-only coefficient controls stay protected. Clean-machine and remaining full-workflow acceptance are still incomplete |
| Native comparison and log review, 0.19.0 | Draft comparison export, CSV quality flags, required channel-selection evidence, full-log save/reopen, renamed-source round-trip, changed-source rejection and narrow segment export passed | Same candidate and development machine; synthetic data only. Complete saved reports checked against expected objects, with independently specified changes/counts/ranges. A rejected review preserved the current note and unselected roles |
| Native timeline and segment review, 0.19.0 | Narrow, equal-time, missing-only and empty ranges; invalid-range rejection; full reset; channel switching; note clearing; segment save/reopen; mismatched/unsupported report rejection passed | Same candidate and synthetic CSV; 12 observed UI checks, 3 complete native output comparisons and unchanged archive/ASAR identity. Initial, reopened and post-rejection segment reports are byte-identical. Clean-machine and remaining workflow acceptance are still incomplete |
| Native file-pair and learning cases, 0.19.0 | File-pair save/reopen, source re-verification, changed-source rejection, learning-case save/reopen and obsolete log-association clearing passed | Same candidate and development machine; synthetic file references only. 11 observed UI checks, 5 complete output comparisons, unchanged fixtures and unchanged archive/ASAR identity. Learning stayed blocked; this does not validate native calibration or log decoding |
| Native detailed comparison import, 0.19.0 | Unknown direction, pair-reference requirement, both numeric directions, required explanation, names-only rejection and valid reimport passed | Same candidate and development machine; 7 observed UI checks, 3 complete native report comparisons, unchanged synthetic inputs and unchanged archive/ASAR identity. Text transitions and incomplete blocks stayed uninterpreted; numeric differences did not become absolute values or coordinates |
| Native sample-project workflow, 0.19.0 | All five parameter shapes, selected/full restore, undo, required review note and save/reopen passed | Same candidate and development machine; 13 observed UI checks, 5 complete native JSON comparisons, 2 byte-equality checks, review timestamp bounds and unchanged archive/ASAR identity. Originals before/after editing and project copies before/after reopening were respectively byte-identical. Synthetic simulation only |
| Desktop automated suite, 0.18.0 | 91 tests passed | Complete coefficient/boundary imports, displayed precision agreement, categorical axes, source-bound identity, malformed input, merge preservation and comparison exclusion |
| Browser workflow, 0.18.0 | Import/merge, read-only coefficient display, labeled boundary edit/undo, note clearing, identity mismatch rejection, source verification, save/reopen and comparison export passed | Saved project/report exactly match independently assembled drafts; native Windows acceptance remains pending |
| Local capture validation, 0.18.0 | 2,334 values matched 27 raw table captures; 3 identity captures checked; 720 coefficient differences checked against independent vendor export | Source hashes unchanged; coefficients remain read-only; no physical scaling or performance validation |
| Desktop dependency audit, 0.18.0 | No reported vulnerabilities | Audit result at check time |
| Native Windows UI, 0.18.0 | Partial: launch, native project open, labeled edit/undo, empty-note rejection and save-dialog cancellation passed | Isolated synthetic fixtures on Windows 11 Home build 26300; Windows Update prompt interrupted save/reopen. Existing development machine, not clean-machine acceptance |
| Desktop automated suite, 0.17.0 | 85 tests passed | Remaining spark stages and cooling imports; evidence, source, units, zones, dimensions, malformed input and draft round-trips |
| Browser workflow, 0.17.0 | Cooling import, spark merge, ten-table comparison, edit/undo, note clearing, project save/reopen and report export passed | A blocking browser discard dialog required native dismissal; native Studio UI acceptance remains pending |
| Local captured-table validation, 0.17.0 | 15 spark and 6 cooling captures checked; 6,816 cell differences checked against independent vendor exports | Displayed precision with explicit rounding tolerances; source tune hashes unchanged; no performance validation |
| Desktop dependency audit, 0.17.0 | No reported vulnerabilities | Audit result at check time |
| Native Windows UI, 0.17.0 | Pending | Browser checks do not establish native-dialog or clean-machine acceptance |
| Desktop automated suite, 0.16.0 | 81 tests passed | Added stage comparison, missing/incompatible coverage, identity conflicts, typed changes and report snapshot binding |
| Browser comparison workflow, 0.16.0 | Load reference, 140-change display, missing-table display, required note, export, live edits, note clearing, undo and clear passed | Downloaded full report exactly matched independently generated result; no native tune writing |
| Local captured-table validation, 0.16.0 | Nine additional stage tables imported; 5,544 cell differences checked against independent VCM exports | Final minimum-spark capture absent; left missing. Native source hashes unchanged |
| Desktop dependency audit, 0.16.0 | No reported vulnerabilities | Audit result at check time |
| Native Windows UI, 0.16.0 | Pending | Browser checks do not establish native-dialog or clean-machine acceptance |
| Desktop automated suite, 0.15.0 | 74 tests passed | Real draft types, provenance, malformed inputs, source verification, merging and read-only unknown definitions |
| Browser real draft workflow, 0.15.0 | Source match/mismatch, edit/undo, required note, save/reopen, complete map display, import/merge and mixed-source rejection passed | Captured local exports; no native tune output or controller validation |
| Local actual-export validation, 0.15.0 | Five prepared drafts; all five source fingerprints matched | Three Sierra stages and two read-only Holley candidates; sources unchanged and excluded from distribution |
| Native Windows UI, 0.15.0 | Pending | Browser tests do not establish native dialog or clean-machine acceptance |
| Desktop automated suite, 0.14.0 | 64 tests passed | All five parameter shapes, V1 migration, units/bounds, unknown read-only paths, dimensions, original fingerprints and review snapshots |
| Browser editor workflow, 0.14.0 | Six-parameter editing, switch undo, review-note gate, save/reopen, legacy migration, search and unknown read-only display passed | Synthetic only; project, backup and review downloads exactly matched independent expected values |
| Desktop dependency audit, 0.14.0 | No reported vulnerabilities | Audit result at check time |
| Native Windows UI, 0.14.0 | Pending | Browser validation does not establish native dialogs or clean-machine acceptance |
| Desktop automated suite, 0.13.0 | 55 tests passed | Includes pattern validation, import limits, source-bound reports and disabled hardware/learning claims |
| Link automated suite, 0.13.0 source | 16 tests passed | Portable decoder cross-checked against 10,000 C-encoded records and golden fixture |
| Browser workflow, 0.13.0 | 1,000-frame rehearsal, plan save/reopen, import comparison, wrong-session/corruption rejection and clearing stale results passed | Synthetic fixtures only; downloaded rehearsal report exactly matched independent calculation |
| Desktop dependency audit, 0.13.0 | No reported vulnerabilities | Audit result at check time, not a guarantee |
| Packaged worker, 0.13.0 | 1,000-frame rehearsal passed in Electron 44.4.5 from packaged ASAR modules | Hidden integration harness with sandbox, context isolation, no Node integration, local file origin and restrictive CSP; no hardware opened |
| Native Windows UI, 0.13.0 | Pending | Browser and worker checks do not establish native save-dialog acceptance or clean-machine release acceptance |
| Desktop automated suite, 0.10.1 | 40 tests passed | Parsers, validation, model/report behavior and regression coverage; not a native UI test |
| Full-log save race, 0.10.1 | Regression reproduced before fix, passed afterward | Selections copied before asynchronous hashing |
| Browser workflow, 0.10.1 | Delayed hashing plus note edit/CSV reload canceled stale saves; subsequent save kept current note | Controlled browser check, not native race reproduction |
| Packaged 0.10.1 source/version | Verified against build source | Unsigned local portable preview |
| Native Windows 0.10.1 | Synthetic CSV import and full-log save passed; saved JSON exactly matched verified baseline | Blank calibration association and no selected roles; source hash, statistics, candidates and disabled-learning flags matched |
| Native Windows 0.10 | Segment reopen and resave passed with exact JSON equality | Synthetic RPM, inclusive 2–3 second bounds and exact note |
| Native Windows 0.9 | Required-note gating, segment save and channel-change note clearing passed | Synthetic full-recording segment |
| Native Windows 0.8 | Range controls, channel switching, reset and full-review save/reopen passed | Synthetic data; saved full-recording report matched browser baseline |
| Native Windows 0.7 | Timeline gaps, channel switching and review restore/save passed | Synthetic RPM/temperature; saved review matched source fixture |
| Native Windows 0.6 | Review import/restore/save passed | Synthetic saved-review workflow |
| Native Windows 0.3 | Sample editing, undo and save smoke checks passed | Simulation editor only |

The 0.10.1 implementation head had successful main CI and Windows packaging checks before this documentation revision. Future commits must use their own check results; this statement does not pre-approve a later build.

## Confirmed-save acceptance, 0.20.0

All JSON exports now use one bounded, caller-checked native save bridge. Tests
verify that failures preserve destination bytes and modification time, partial
temporary files are cleaned on handled failures, concurrent saves and normal
closing are blocked during a pending write, and a save starting during a close
prompt invalidates the pending discard approval. Renderer tests preserve the
selected snapshot while later edits occur and never report a canceled, failed or
browser-only download as a completed save.

Native checks on 2026-10-20 used the packaged preview and synthetic data on the
existing Windows development PC. Escape canceled a named save without creating
it; retry saved a complete six-parameter project. A `.hpt` destination was
rejected with a visible failure and no file. Declining replacement preserved the
existing JSON and its modification time. Selecting a new name then saved the
original backup. Project and backup matched the complete independently recorded
sample baseline byte for byte. A full-log export matched the complete previously
verified synthetic report with the deliberately unselected channel roles. Both
panel and pinned messages reported the confirmed save, and Enter in the
subsequent close warning kept the window open.

The 123 tests ran locally on Node 24.13.1; remote Node 22 CI was not rerun.
Disk-full/locked-file and pending-write close races were automated tests, not
native Windows reproductions. Native replacement acceptance, the remaining
export panels, Windows scaling, clean-machine launch and comprehensive candidate
acceptance remain pending. No hardware or customer tuning files were used.
These protections are not autosave, crash recovery or a power-loss guarantee.

## Native 0.19 candidate record

The tested portable candidate was built from `1ade4379c6b87ebb2ca5221522454f93df31e798`.
Its archive SHA-256 is `d691506a87c102ef5962b8c5a462007d205957a14eb935af8790cf722aaa5818`;
its packaged `app.asar` SHA-256 is `5daad033ffa80e212593c70f35998e0ffa7a54939a0106c442afa23ad3fff827`.
Testing on 2026-10-16 used a synthetic exported-value draft with eight editable labeled boundary values and four read-only unknown coefficients. A 2×2 range received +100 rpm as one transaction. Saving, undoing and reopening preserved the expected originals, edits, axes and evidence. Native backup and review exports matched complete expected JSON objects. Declining an overwrite preserved both backup content and modification time. The default close choice kept the app open.

The 0.18 test interrupted by Windows Update remains a historical partial result; these results belong to the separate 0.19 candidate. No product code changed during this acceptance pass, and no replacement archive was generated. The machine already has development tools installed. Do not treat this as clean-machine or comprehensive release acceptance.

The follow-up native review pass on 2026-10-16 used the same ASAR hash. Comparing the saved four-cell edit against its original produced the expected four +100 rpm differences; the unknown coefficient parameter remained not comparable. The saved report preserved both draft snapshots and matched the complete expected report.

A six-row synthetic CSV contained two RPM candidates, one missing RPM value, one nonnumeric RPM value, a duplicate timestamp, a text channel and an unsupported airflow unit. Selection remained explicit, and saving a selected channel without an explanation was rejected. The full-log export preserved the chosen channel and explanation, counts, flags and source fingerprint. Reopening worked with matching contents and with an identical renamed CSV; the resaved report changed only the source filename. Changing one RPM sample from 800 to 801 caused the old review to be rejected. A subsequent save verified that the current note and unselected roles survived the failed restore.

The inclusive 2–3 second segment contained two numeric readings (1,200–1,600 rpm) and one nonnumeric reading. Its native export matched the complete expected range, note, counts and fingerprint. The subsequent timeline pass below completed the corresponding range and segment checklist steps. These checks did not exercise a board or vehicle, and did not change product code or the archive.

The native timeline pass on 2026-10-16 used the altered six-row synthetic CSV. Equal-time bounds at 1 second showed one missing cell and no numeric readings; equal-time bounds at 2 seconds retained both the numeric and nonnumeric rows at that timestamp. The empty 1.1–1.9 second window showed zero readings with no numeric chart. Reversed 2–1.9 second bounds and out-of-recording 2–5 second bounds were rejected with segment saving disabled. The full-recording interval list preserved the missing 1–2 second interval without numeric extrema. Switching to the second RPM channel retained 0–4 second bounds and showed all six numeric readings.

Full reset, channel switching and manual range editing cleared the segment note; changing range inputs also invalidated the displayed segment until applied. Reopening a saved segment restored channel 1, inclusive 2–3 second bounds and its exact note after fingerprint verification. A segment tied to the original CSV and a full-log report presented as a segment were both rejected without changing the active segment or its note. The full-log association note also remained present in the observed UI. The initial segment, resaved reopened segment and resaved post-rejection segment each matched a complete expected JSON object independently assembled from the synthetic rows; all three files were byte-identical. Twelve observed UI checks, three output comparisons and the unchanged candidate hashes passed. This was an acceptance/documentation pass only; no automated product suite rerun or new package is implied.

The file-pair and learning-case pass on 2026-10-18 used the same candidate. Two eight-byte header-only HPT fixtures were fingerprinted without a claim of decoded tables or controller validity. Reopening their saved case restored the vehicle/build notes and required both source files to be reselected before saving again. A same-size fixture with one changed byte was rejected; selecting both matching files enabled saving. The initial and reopened native records matched the complete independently assembled expected JSON and were byte-identical.

A separately prepared synthetic learning record contained original/final tune references, two logs associated with the original fingerprint and one associated with the final fingerprint. Native save, reopen and resave preserved the complete record; both saved copies were byte-identical. Reopening explicitly identified unverified source references and owner-stated associations. Replacing the original tune with the changed fixture cleared its two log associations, preserved the final tune's association and reset the readiness display. Rechecking still blocked learning and required the exact calibration for the unconfirmed logs. The changed saved record matched a complete expected object, including notes, displacement, file order and association values. This pass did not exercise initial attachment of every log role or establish that the arbitrary HPL bytes were a valid recording.

Eleven observed UI checks, five native JSON comparisons, unchanged source fixture bytes and unchanged candidate hashes passed. No product code changed, no automated product suite rerun is implied, and no replacement download was needed. Clean-machine and remaining full-workflow acceptance are still pending.

The detailed comparison pass on 2026-10-19 imported a synthetic CSV with a 2×2 numeric table, scalar, single-column vector, text transition, repeated diagnostic entries and incomplete table. Unknown direction preserved raw differences and disabled saving until a file-pair reference was selected. Choosing before-minus-after reversed numeric signs in the displayed after-minus-before summary; choosing after-minus-before retained them. The numeric table kept three changed cells out of four, including an unchanged zero. Text transitions retained their notation, and diagnostic/incomplete blocks remained uninterpreted. Operating coordinates stayed unavailable.

Saving an interpreted report without direction evidence was rejected. Three native reports—unknown direction, before-minus-after and after-minus-before—matched complete independently assembled expected JSON objects, including raw rows/values, source text fingerprint, pair reference, hypothetical arithmetic explanation, summary and disabled-application flags. The two explained directions were separate synthetic scenarios, not verification of real calibration values. A names-only export was rejected with saving disabled, the previous comparison removed, direction reset to unknown and explanation cleared; the pair reference remained explicitly operator supplied. Reimporting the detailed CSV restored its raw summaries and enabled saving. Seven observed UI checks, three output comparisons, unchanged synthetic inputs and unchanged candidate hashes passed. No product code or package changed, and no automated product suite rerun is implied.

The sample-project pass on 2026-10-19 used the built-in six-parameter simulation. The first MAF curve value changed from 10 to 11 g/s, the first VE map cell from 40 to 42%, idle from 800 to 850 rpm, the demonstration selection from PRIMARY to ALTERNATE and the demonstration switch from false to true. The spark map stayed unchanged. These were synthetic acceptance inputs, not calibration recommendations.

Restoring the selected switch left the other four edits intact; one Undo recovered the switch edit. Restoring all editable originals removed every change and disabled review export; one Undo recovered all five edits. Review export without a note was rejected without opening a save dialog. The validation message appeared in the status area above the editor, outside the bottom viewport; error visibility remains part of the pending usability review. Adding a note enabled the native review save.

Both original backups matched the complete independent baseline and were byte-identical despite the intervening edits and restores. The edited project and reopened/resaved copy matched the complete expected project and were byte-identical. Reopening retained all five changes, cleared the review note and started with empty undo history. The complete review matched independent expectations for original fingerprint, unchanged axes/originals, five typed changes, coordinates, units, deltas, multipliers, note and project snapshot. Its dynamic timestamp fell within the recorded export action window. Thirteen observed UI checks, five complete JSON comparisons, two byte-equality checks, the timestamp check and unchanged candidate hashes passed: 22 checks total. No product code changed, no automated product suite rerun is implied, and no replacement package was built.

## Native usability follow-up, 0.19.1

On 2026-10-20, the 0.19.0 candidate reproduced a numeric-cell keyboard bug: after an edit, Tab committed the value but lost focus when the table was replaced. The next Tab returned to the same cell. Version 0.19.1 restores the position in the keyboard sequence after validation. It also adds persistent workbench navigation, a dismissible editor status area, clearer focus outlines and a keyboard-focusable horizontal table region.

The packaged 0.19.1 preview imported the untouched six-parameter baseline through the keyboard and native file dialog. Numeric Tab committed the first MAF value from 10 to 12 and focused the second cell; Shift+Tab committed the second value from 25 to 26 and returned to the first. Entering zero was rejected, preserved 12 and advanced focus with the error visible above the table. Exporting a review without a note showed its validation message in the bottom save viewport.

At the captured 695×845 window size, navigation, review and save controls remained reachable and readable. Activating Save and pressing Tab reached Save project copy; Enter opened the native dialog and saved a uniquely named synthetic project. Dismissing the message restored navigation order. Keyboard activation of Edit parameters focused its heading, and Tab from the VE parameter list reached the outlined table region, where Right scrolled the columns horizontally.

The complete saved project matched the independently verified baseline with exactly the two intended MAF edits. All other parameters, fixed axes and originals were preserved; the source baseline hash remained unchanged. Nine observed UI checks and two file checks passed. Mouse input was used to position some regression checks; this is not a claim that every workflow was tested entirely without a mouse. The 0.19.0 historical results above do not automatically qualify this replacement executable.

## Minimum-height and close-dialog follow-up, 0.19.2

The 2026-10-20 follow-up reached the configured minimum window height, with captures at 695×545 for 0.19.1. Open and Save controls and the required-review-note message remained reachable. Canceling a native save produced no file at the chosen path. Retrying produced a complete project with the expected two MAF edits. Attempting to export the original backup over that disposable project opened an overwrite prompt; choosing No and canceling preserved both its bytes and modification time.

The 0.19.1 close warning preserved data when Enter chose Keep editing, but the page's visible keyboard focus could remain inactive afterward. Version 0.19.2 lets the close cancellation finish while an asynchronous native warning is shown, then refocuses the page for Keep editing or Escape. Repeated close attempts share the pending prompt; only an explicit discard response permits one subsequent close. A failed dialog keeps the window open.

Native verification of the final 0.19.2 implementation restored the focused search field after Enter chose Keep editing, and Tab continued to the parameter library with a visible outline. At captured 701×545 size, Escape from another close warning restored the selected project name; Tab then reached the search field. Save remained reachable from the shortcut and keyboard. The resulting native project exactly matched the original six-parameter baseline with only the intended synthetic name change. The earlier 0.19.1 cancellation/retry output also matched its complete expected project.

This pass recorded seven observations on 0.19.1, four on the corrected 0.19.2 candidate, and five file checks. Windows Settings did not expose a targetable window, so OS display scaling was not changed or verified. This was not clean-machine acceptance, a real-file calibration test, a native destructive-discard test, or a rerun of all historical UI workflows. The complete automated desktop suite passed 105 tests; the five close-state tests cover the explicit-discard path without discarding customer data.

## View size and reproducible package checks, 0.21.0

Native checks on 2026-10-20 used an isolated packaged build with ASAR SHA-256
`cc0f6b1e6f151c01d4cadd2d56855f9e77a47b7edb81c88aed772913c1963288`.
The window initially showed 100%. Ctrl+Plus selected 125%; the View size selector
applied 200%. At captured 690×545 minimum window size, Open project and Save
shortcuts remained reachable, the sample button created a project, and Tab from
the Save heading visibly focused Save project copy. Enter opened the native
dialog. Its saved JSON matched the independently recorded six-parameter sample
byte for byte: 2,158 bytes, SHA-256
`7fadae73328fd77abec6d58917b1ec602a91fbbda3f1a87344e6d8be4f18c859`.
The toolbar could be scrolled independently to read the save status. Ctrl+Minus
selected 175%, Ctrl+0 returned to 100%, and Reset view separately returned from
125% to 100%. These checks used synthetic data only.

The standard package command now checks all 44 allowlisted application files,
the displayed/manifest version and native binding placement, and rejects
unexpected application paths or forbidden tune/test data. It runs the bundled
Electron runtime in a temporary working directory with only the Windows system
directory on PATH and no Node search/options variables. Loading the native serial
binding, saving/reopening a complete edited project, preserving its original,
and a four-frame software rehearsal all passed without enumerating or opening
hardware. Seven archive-validation tests include six deliberate broken packages.
The full suite passed 130 tests on local Node 24.13.1; the audit reported zero
vulnerabilities. The Windows Node 22 workflow now retains the verification report,
but remote CI was not run in this pass.

Final packaging after these documentation updates must match the tested
application code byte for byte; documentation changes may change the ASAR hash.
Record that final hash and source commit in the generated verification report.
App view size is distinct from Windows display scaling. No clean machine,
OS scaling, real tune editing, physical CAN test or comprehensive workflow rerun
is claimed. The public distribution gates below remain open.

## Native sensor-check acceptance, 0.27.0

The scoped native pass on 2026-10-26 used the existing portable candidate built
from `216f4a80857d809870a9d232980977e6350ccb08`, on Windows 11 Home
10.0.26300 (build 26300), with Codex operating the Windows UI. The displayed
version was 0.27.0. Its ZIP SHA-256 remained
`99ca8f7d586e4beec73ab04997a0b48204afb9532dac2d206a1e2c12e9b6cdbe`;
its packaged ASAR SHA-256 remained
`d025b27452ad75007dd624d509ff64ecd505a39399ebc68e838fab94f8901443`.

Reopening the synthetic learning case marked saved CSV references as requiring
recheck. Attempting to reopen its V5 comparison before rechecking was rejected,
with comparison saving disabled. Selecting both matching CSVs through the native
file dialogs recomputed their readings. The restored comparison retained its
MAF channel, source/tune associations, time windows, operating band and run setup.
The complete earlier reported pass remained unvalidated; the partial later
reported failure displayed its five missing details.

Editing the earlier device description cleared the comparison and review note,
and disabled saving. Native keyboard entry changed the check date from October
26 to October 25. A fresh note and comparison rebuild retained both edits. Tab
navigation from Compare reached the result region, setup disclosure and Save.
Canceling the native save wrote no file; retrying saved the complete expected
record. Reopening it restored the edited description and date. Imports that
retargeted the record to another channel or claimed verified provenance were
rejected without losing the current comparison or note.

The initial native save and the reopened/resaved record after both rejections
matched complete expected JSON objects and were byte-identical: 23,111 bytes,
SHA-256 `062502abf7d08e196853065f9cf38d930c222a2b998e4278807cf7616a32c78f`.
Switching from MAF to MAP then cleared both sets of sensor-check fields and
outcomes, the comparison and its note, and disabled saving. The prior saved
report remained on disk.

Evidence is retained locally in `outputs/studio-027-native`, outside the
repository. No product code or package changed, and no local automated suite
rerun is implied by this acceptance pass. This machine has development tools
installed. Clean-machine launch, Windows scaling, native legacy-report migration,
all outcome/date-picker interactions and comprehensive workflow acceptance remain
pending. No customer data, board access, sensor validation, learning update or
vehicle writing was involved. These results qualify only the identified binary
and observed paths; the public distribution gates remain open.

## Next milestone: candidate acceptance on Windows

Use one identified candidate build and synthetic fixtures. Record its commit, displayed version, archive SHA-256, Windows version, tester, date and each result. Do not overwrite another version's evidence. Keep files in a dedicated local test folder.

- [ ] Extract and launch the candidate on a clean supported Windows x64 environment without Node installed. Record OS/build and any launch/security failure; do not bypass warnings.
- [x] Create a sample project, export original, edit, undo, reset, save and reopen. Confirm original data is preserved and review-note requirements work. Passed 2026-10-19 on candidate `1ade437`; five editable shapes, selected/full restores and both undo paths checked. Original backups were byte-identical; edited and reopened/resaved projects were byte-identical; all five native output files matched complete independent expectations.
- [x] Import synthetic original/final HPT evidence, save/reopen the case and verify a changed source is rejected. Header acceptance alone must not claim a valid controller calibration. Passed 2026-10-18 on candidate `1ade437`; both sources required re-verification and both native saves were byte-identical.
- [x] Save/reopen a synthetic learning case. Change a tune fingerprint and verify obsolete log associations clear; readiness remains blocked. Passed 2026-10-18 on candidate `1ade437`; two original-tune associations cleared while the final-tune association remained, and all three native outputs matched independently assembled expected records.
- [x] Import synthetic detailed comparison evidence. Verify unknown direction, required direction evidence, names-only rejection and saved report contents. Passed 2026-10-19 on candidate `1ade437`; both numeric directions and valid reimport were checked, and all three native reports matched complete independent expected objects.
- [x] Import a synthetic CSV containing numeric, missing and text values. Review duplicate role candidates, evidence requirements and unsupported roles. Confirm the saved full-log report exactly preserves documented choices and notes. Passed 2026-10-16 on candidate `1ade437`.
- [x] Reopen that full-log review with matching, renamed and altered CSV contents. Verify altered contents are rejected without losing current choices. Passed 2026-10-16 on candidate `1ade437`; the altered-source test preserved an intentional unselected mapping and current note.
- [x] Apply a narrow range, equal-time bounds, empty window and full-recording reset. Switch channels; verify counts, missing intervals and bounds. Reject reversed/out-of-recording bounds. Passed 2026-10-16 on candidate `1ade437` with missing-only and duplicate-time cases included.
- [x] Save/reopen a noted segment and compare JSON. Verify channel/range changes clear the note, unsupported reports fail and failures preserve the current view. Passed 2026-10-16 on candidate `1ade437`; native reports before reopening, after reopening and after both rejected imports were byte-identical and matched independent expected JSON.
- [x] Cancel a native save dialog, retry with a new filename, and verify the successful output on disk. Exercise overwrite cancellation using disposable synthetic files only. Confirm closing with unsaved work defaults to keeping the app open. Passed on 0.19.1 with file/mtime comparisons; 0.19.2 additionally verified the corrected keep-editing focus and subsequent save. These scoped results do not imply a complete UI rerun of 0.19.2.
- [ ] Check keyboard-only import/edit/save navigation, focus visibility, minimum window size and Windows display scaling. Partial passes on 2026-10-20: scoped keyboard import, numeric edits, save activation, horizontal table scrolling and minimum-height navigation passed at the documented sizes; 0.19.2 corrected focus after the close warning. Windows display scaling remains unverified.
- [ ] Rerun desktop tests, dependency audit, main CI and Windows packaging for the candidate commit. Inspect the package for unexpected customer/source data and verify packaged source/version.

Mark steps only after execution; retain expected/actual results. Deliberately delayed asynchronous race checks should continue in automated/browser tests, where timing can be controlled reliably.

## Separate public distribution gate

- [ ] Decide and document supported Windows versions and support/issue-reporting route.
- [ ] Choose a signing/distribution approach and resolve any cost or account requirements before purchase or enrollment.
- [ ] Produce a signed release and validate download, extraction/install, launch and removal on clean supported environments.
- [ ] Publish version-specific release notes, checksum and exact limitations after candidate acceptance and owner release approval.

A signed installer/updater, controller adapters, adaptive learning and physical ECU writes are separate capabilities, not implied by completing the preview checks. The authoritative DD84 LINK handoff still requires controller-specific bench interruption/recovery validation before real writes.
