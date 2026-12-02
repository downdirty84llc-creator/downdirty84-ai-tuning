# Studio 0.38.0 preview evidence

Recorded December 2, 2026. This unsigned preview adds guided GM controller intake,
local save/reopen, a privacy-limited support summary and actionable board errors.
The [customer research](DEVICE-CUSTOMER-RESEARCH-2026-12-02.md) identifies the
sources, implemented changes and remaining physical engineering requirements.

## Exact candidate

- Application source: `8724ef06d0f2ac75472f1e30c7d03419bbe9ced0`; packaging verified a clean application source tree.
- Runtime ASAR SHA-256: `dae251e2a9773310fea35806733fbaadd587a29df0350ab760d16bee0d28e1c4`.
- `DD84-Calibration-Studio-0.38.0-Windows-x64-preview-Setup.exe`: 110,934,098 bytes; SHA-256 `82a06e60ed0e90ed5488a27f29e6f2fb98e426ed3cf7995d004959a3c0d15f93`.
- `DD84-Calibration-Studio-0.38.0-Windows-x64-preview.zip`: 154,944,142 bytes; SHA-256 `b92cf93b8d4623c7e0bec8624cf56bb7c5dfdb334e56b5b9aa0341a37e134771`.
- Local runtime and verification: `products/dd84-desktop/dist/release-0.38.0/`.
- Distribution and byte manifest: `products/dd84-desktop/dist/installer-0.38.0/`.

## Executed checks

| Check | Result and scope |
| --- | --- |
| Studio unit/security/data tests | 278 passed, zero failed |
| Workspace browser tests | 72 passed using installed Microsoft Edge; bundled Playwright Chromium was unavailable |
| Web production build | TypeScript and Vite passed |
| Packaged application | 77 application files matched; no unexpected application files; native serial binding loaded without hardware access |
| Packaged data workflows | Edited project saved/reopened with original preserved; saved cases/comparisons and source recalculation checks passed |
| Installer payload and signing tests | Three payload checks and four signing checks passed; actual unsigned executable correctly rejected by signed-release verification |
| Distribution build | Installer and ZIP completed; original/staged application bytes matched |
| 0.38.0 native installer/portable workflow | Not run; earlier-version manual results do not qualify this artifact |
| 0.38.0 clean Windows acceptance | Not complete |
| Publisher signing / customer download | Not configured / not tested |

The new tests cover unknown/mismatched controller identity, separate Global A/B
routes, bounded malformed imports, forged URLs/capability claims, privacy-limited
support export, unsaved replacement/cancel and save/reopen. All combinations keep
vehicle read, unlock and write unavailable. Source and UI checks do not establish
physical protocol compatibility.

## Release limits

Studio 0.37.1 installed and launched from Start in the isolated Windows VM on
December 2. Its sample edit/cancel/save/reopen passed: working 12 and original
10 remained, with Undo disabled after reopening. The existing-file replacement
warning and No/Cancel path also passed. The separate
[clean Windows record](WINDOWS-CLEAN-TEST.md) tracks only the exact checks observed
there. That older binary does not include this intake and cannot qualify 0.38.0.

This preview is not the final customer release. Remaining gates include exact
candidate native save/reopen/installer lifecycle, independent portable launch,
keyboard/display coverage, publisher signing, stable customer delivery and
controller-specific hardware/transport/recovery validation. The GM intake is
manual planning information, not vehicle identification, telemetry or an unlock.
External service references do not grant DD84 compatibility or licensing.
