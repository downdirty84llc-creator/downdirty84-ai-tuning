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

Packaged and installed checks for the exact new bytes, CI results, new artifact
hashes and manual VM confirmation are pending at this preparation checkpoint.
No old executable's acceptance is silently carried forward. Publisher signing,
fresh customer-download acceptance and remaining workspace/display coverage stay
open. No final release was published.
