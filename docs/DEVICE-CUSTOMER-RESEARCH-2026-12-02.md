# DD84 customer device research and implementation

Reviewed December 2, 2026. This is a targeted review of comparable tools, first-person customer reports and vendor documentation, not an exhaustive survey or a measured failure-rate comparison. Forum reports are unverified customer experiences. Suggested engineering changes are DD84 design decisions, not conclusions about a competitor's circuitry.

## Findings translated into product work

| Tool / evidence | Customer friction | DD84 response | Current status |
| --- | --- | --- | --- |
| HP Tuners MPVI3/MPVI4: [owner reports USB power works but OBD power/communication fails](https://www.reddit.com/r/HPtuners/comments/1wu8787/mpvi3_obdside_hardware_failure_after_very_little/) | A USB connection can look healthy while the vehicle side fails; repair and warranty expectations matter. This is one report, not a failure-rate estimate. | Separate USB handshake, vehicle power, transceiver and bus diagnostics; repairable harness, explicit warranty/service policy. | Studio connection guidance now distinguishes USB from vehicle-side validation. Electrical diagnostics and warranty terms remain pending. |
| HP Tuners: [owners discuss mobile/standalone logging access and channel limitations](https://www.reddit.com/r/HPtuners/comments/1mwlti3/hptunerstdn_required_to_use_a_mobile_phone_to_log/) | Customers want logging without carrying a laptop and need to know which channels are available before recording. This does not establish current vendor entitlements. | Local-first recording design, pre-record channel coverage, clear missing-channel and dropped-frame indicators, later phone companion. | Existing offline CSV channel review remains available; standalone hardware recording and mobile capture are not implemented. |
| EFILive FlashScan/AutoCal V3: [official USB troubleshooting](https://service.efilive.com/kb/articles/v3-usb-faq) and [firmware release discussion](https://forum.efilive.com/printthread.php?page=1&pp=10&t=31955) | USB cables, firmware and boot-block compatibility complicate setup; release-specific compatibility problems can obstruct updates. | Actionable errors; board/firmware identity check; signed update compatibility manifest and rollback design. | Actionable USB/timeout/disconnect/firmware help implemented. Existing board identity checks retained. Signed physical firmware update/rollback remains pending. |
| COBB Accessport: [used-device customer complaint](https://www.reddit.com/r/WRX/comments/17iqc32/married_accessport/) and [vendor used-device guide](https://cobbtuning.atlassian.net/wiki/spaces/PRS/pages/362972179/Buying+a+Used+Accessport) | Buyers confuse the physical device with a usable license; a device paired to another vehicle may require additional service. | Show device ownership, controller support and provider licenses as separate concepts. Obtain a complete quote before purchase; plan an explicit ownership-transfer process. | Intake records licensing review and states that another provider's service does not enable DD84. Production ownership transfer is not implemented. |
| SCT X4/BDX: [official quick guide](https://sctflash.com/wp-content/uploads/2023/04/7015-99_X4_QIG_v2.0_EPA.pdf), [incorrect-vehicle support article](https://derivepower.freshdesk.com/support/solutions/articles/72000573693-110d5-married-status-check-failed-incorrect-vehicle-) and [recovery support workflow](https://derivepower.freshdesk.com/support/solutions/articles/72000604337-how-to-utilize-the-recovery-submission-bot) | Driver/strategy-file mismatches, original-file integrity and recovery evidence are support burdens. | Match exact controller/OS; protect backups; provide a small support report with an explicit data-sharing choice. | Controller/OS intake, local save/reopen and privacy-limited category-only support export implemented. No upload occurs. ECU recovery remains an unqualified capability. |

No competitor-specific cable, voltage, fuse, reset or flash procedure is applied to the NXP prototype. Existing [external bench requirements](../products/dd84-link/docs/EXTERNAL_BENCH.md) remain authoritative for its wiring.

## GM 2020 and newer: what the research establishes

Model year alone does not determine controller family or security architecture. Engine and transmission modules require separate identification and review. DD84 must capture the actual family, part number, software/OS ID and Global A/Global B platform rather than guess from the year.

- HP Tuners documents a [non-Global B E90/E93 service](https://www.hptuners.com/product/gm-e90-e93-ecm-services/) with specific vehicle and part-number restrictions.
- Its [Global B E90/E93 service](https://www.hptuners.com/product/gm-e90-e93-ecm-service-global-b/) is a separate send-in service involving the original ECM.
- Its [Global B overview](https://www.hptuners.com/gmglobalb/) describes controller upgrades and individual licensing within its own interface/software ecosystem. Other current controller services are listed in the [service catalog](https://www.hptuners.com/product-category/services/upgrade/).
- Its [module requirements](https://support.hptuners.com/support/solutions/articles/153000064251-does-my-vehicle-modules-require-tcm-pcm-service-) distinguish ECM services from T87A/T93 transmission services.

Targeted follow-up for the owner's 2020 Silverado LT found newer provider guidance:
supported non-Global B [T93 stock modules](https://www.hptuners.com/product/gm-t93-tcm-services/)
have an OBD-based upgrade route, and the [T87A update](https://www.hptuners.com/articles/hp-tuners-updates-support-for-gm-t87a-tcm/)
replaces older send-in guidance. Studio 0.38.1 uses these specific references.
Provider equipment/licensing still applies; neither enables DD84 vehicle access.
See the [first target scope](GM-2020-SILVERADO-53-TARGET.md) for unresolved identities.

Vendor pages differ in their references to interface generations. The intake deliberately does not hardcode a universal MPVI-generation requirement or quote. The exact current product page and provider confirmation must settle hardware, software, fees, part-number support and service conditions for the actual vehicle before purchase.

These are external provider routes, not an interoperability agreement, a public unlock API or evidence that an upgraded controller will work with DD84. No documented provider API/license enabling DD84 hardware to perform those unlocks was established in this review. No provider credentials, algorithms, keys, proprietary definitions or firmware were copied.

## Implemented in the 0.38.0 source preview

- Branded **Device & vehicle setup** workspace with a three-step GM intake.
- Engine/transmission and Global A/Global B selections; candidate service references only when the controller/platform/module combination matches the curated catalog. This is not a supported-vehicle database.
- Explicit unknowns, mismatched module types, missing part numbers/OS IDs and unverified service completion.
- Reported ownership, backup, power, licensing and recovery preparation checks. Every combination remains unable to read, unlock or write a vehicle.
- Local JSON intake save/reopen; imported claims and URLs discarded and decisions recalculated. Unsaved work requires an inline replacement choice and is protected on close.
- Separate support summary containing only fixed selections/check statuses. Typed model, engine, controller IDs and all arbitrary fields are excluded. It contains no live telemetry or attachment and sends nothing.
- Board errors now include USB-only recovery steps. Handshake/loopback success cannot imply transceiver, external wiring, vehicle support or authentication success.

The existing 0.37.1 installer in the clean Windows VM does not contain these new features. Testing that installer cannot qualify the new source revision.

## Required work before a real DD84 GM unlock release

1. Select an initial exact vehicle/controller/OS combination and obtain a spare bench module and lawful, documented access method or provider integration agreement. Owner authorization and a reference service/stock backup are necessary inputs; the current intake is not verification of them.
2. Qualify the external CAN transport and protected power hardware. Confirm physical board revision and pinout. Demonstrate listen-only behavior, error accounting and safe startup before vehicle connection. The FRDM board is a development board, not the final consumer OBD product.
3. Implement the controller adapter against that documented access method, with signed identity-bound packages and measured preconditions. A catalog entry or operator checkbox must never be a flash authorization token.
4. Bench-test interruptions at each erase/program/verify stage, wrong image/controller/VIN/software/device, bad signature, rollback and recovery from last-known-good. Preserve originals independently of updates. Physical writes remain disabled until these results qualify the exact controller family and software range.
5. Run installer/portable acceptance, publisher signing and download-reputation tests on the exact release artifacts. Perform electrical/environmental/EMC, enclosure, connector, thermal, ESD, transient, battery-drain and production end-of-line qualification before a customer hardware release.

## Hardware improvements to design and validate

| Priority | Customer-facing result | Required physical evidence |
| --- | --- | --- |
| P0 | Keyed, labeled, replaceable OBD harness with strain relief; no loose exposed board wires | Continuity/polarity verification, insertion/removal and pull/flex testing on the actual assembly |
| P0 | Distinct status for USB, vehicle power and CAN health; text explanations in Studio | Independent supply sensing, transceiver/bus diagnostics and fault injection; the present USB handshake is insufficient |
| P0 | Protected power path and no unintended vehicle-bus activity | Reverse polarity/transients/ESD/brownout and silent-start validation with qualified equipment |
| P0 | Recoverable updates and preserved original calibration | Independent original backup, signed update checks and interrupted-update/flash recovery evidence |
| P1 | Compact insulated enclosure, visible labels and accessible recovery connector | Fit/thermal/drop/strain tests; no certification or manufacturing readiness claimed |
| P1 | Simple offline recording, export and later phone setup | Real capture data, missing/dropped-frame accounting, restart integrity and customer usability tests |
| P1 | Clear ownership transfer, repair process and costs | Defined support policy and authenticated transfer implementation; no unapproved pricing promises |

No new hardware has been manufactured or flashed during this research/software change.
