# First GM development target: 2020 Silverado 1500 5.3L

Recorded December 2, 2026. The owner selected a **2020 Chevrolet Silverado 1500
LT, 5.3L**, requesting **both engine and transmission tuning**. These are reported
vehicle details. Engine RPO, transmission RPO, ECM/TCM family, service numbers and
software/OS IDs have not been captured. No VIN or customer files belong in this
public implementation record.

The owner reports no existing HPT read or controller-information report and is
open to any of the proposed interface types. No specific MPVI or scanner model
has been identified. This preference does not establish hardware ownership,
compatibility, or authorization to purchase a device. Select a supported
identification workflow once an exact interface is known; keep the NXP prototype
on its qualified USB bench workflow.

## Identification before implementation

Chevrolet's [2020 Silverado brochure](https://cdn.dealereprocess.org/cdn/brochures/chevrolet/2020-silverado1500.pdf)
lists the LT 5.3L configuration with the L84/8-speed combination. Treat this as a
factory candidate, not proof of the actual truck: confirm its build information
and both controller reports, including replacement/swapped modules. The
[Chevrolet owner manual](https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2020/chevrolet/silverado-1500/2020-chevrolet-silverado-owners-manual.pdf)
distinguishes L82 and L84 5.3L engines. A model-year lookup cannot substitute for
controller identification.

| Module | Candidate to investigate | What remains unknown |
| --- | --- | --- |
| Engine | Original L84 application: non-Global B E90 provider route | Actual RPO, ECM family, service/part number, OS, prior modifications/service |
| Transmission | If actual 8/10-speed with T93: non-Global B T93 provider route | Actual transmission RPO, TCM family, part number, OS and prior service |

HP Tuners' [E90/E93 service page](https://www.hptuners.com/product/gm-e90-e93-ecm-services/)
lists this generation's L84 E90 application and restricts accepted service numbers.
Its modified ECM service is tied to its own tuning ecosystem; it is not a DD84
unlock or compatibility agreement. Do not purchase an ECM/service for DD84 use
based on this candidate alone.

The current [non-Global B T93 page](https://www.hptuners.com/product/gm-t93-tcm-services/)
states that supported stock T93 controllers can receive an OBD-based upgrade
without an upgrade fee, effective March 17, 2026. Provider tuning licenses and
equipment are separate. The page's replacement-controller product is optional,
not a required send-in step. The [T87A announcement](https://www.hptuners.com/articles/hp-tuners-updates-support-for-gm-t87a-tcm/)
also supersedes older send-in guidance for its supported applications. Neither
procedure is an available DD84 API or an implemented DD84 capability.

## Implemented now

- Separate ECM/TCM starter intakes with unconfirmed controller/platform/transmission.
- Reported transmission saved/reopened; missing field in older V1 records defaults
  to unknown. Invalid enums are rejected.
- Unsaved work protected when switching module shortcuts; separate default
  ECM/TCM filenames reduce accidental replacement.
- Updated provider guidance and a 6-speed/T93 conflict check. All readiness
  combinations continue to deny DD84 vehicle reads, unlocks and writes.

## Engineering gates still open

1. Capture each actual module's family, part/service number and OS from an existing
   diagnostic/controller-information report. Obtain the engine/transmission RPOs.
   Identification does not require flashing or probing security routines.
2. Obtain a documented/licensed access method compatible with DD84 and a matching
   spare bench ECM and TCM. The consumer provider pages above are not such a method.
3. Qualify the protected power and external CAN hardware. USB handshake/internal
   loopback results do not establish vehicle bus readiness.
4. Implement and independently validate each adapter's definitions, original
   preservation, package identity/signature checks and interrupted-write recovery.
5. Qualify the exact software and hardware release before customer vehicle use.

No real controller was connected, unlocked or flashed in this change. No seed/key
method, proprietary firmware or controller definition has been copied.
