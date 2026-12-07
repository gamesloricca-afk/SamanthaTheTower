# Attachment-to-Report Acceptance Matrix

**Task:** SJI-ATTACHMENT-HANDOFF-ACCEPTANCE-001  
**Basis:** Existing TestAccount staging evidence re-fetched during this task.

| Gate | Required evidence | Observed evidence | Disposition |
|---|---|---|---|
| A1. Attachment identity | Exact current-turn uploaded file available; filename/size recorded privately | No player JSON attachment available in this task context | BLOCKED |
| A2. Reader/runtime | Pinned SDK bundle/package and supported runtime identified | Historical 2026-12-06 run documents Node.js 22.16.0 and browser bundle 0.14.1 | HISTORICAL PASS |
| A3. Public reader invocation | Public TowerSDK reader invoked on the current attachment | Historical `readSjiBrowserExport(Blob)` invocation documented; no invocation on a current-turn attachment | CURRENT RUN BLOCKED |
| A4. Extractors | All available public extractors return and errors are retained | Historical seven extractors completed without exception | HISTORICAL PASS |
| A5. UAP fidelity | Exact SDK envelope, sdkRoot, extracts, native types, null/false/zero/empty values preserved | Existing extraction record and structural contract describe preservation; no fresh UAP produced in this task | HISTORICAL ARTIFACT / FRESH RUN BLOCKED |
| A6. Samantha handoff | Actual UAP available in active analysis context | Historical record says UAP retained in that active Data Analyst session; no current-turn UAP generated | HISTORICAL PASS / CURRENT BLOCKED |
| A7. Field/catalog reconciliation | Each report value traced to exact UAP path and pinned SDK catalog/function | Mapping procedure and calculation rules exist; not every report mapping has evidence of completed verification | OPEN |
| A8. Ten-section rendering | All ten sections emitted in one completed report | Report spec defines ten sections; no fresh report rendered in this task | NOT TESTED |
| A9. Report validation | Every applicable checklist item has evidence; uncertainties remain visible | Checklist exists; full fresh-report checklist execution is not evidenced | NOT ESTABLISHED |
| A10. Automatic trigger | Demonstrated automatic invocation caused by upload | Existing docs explicitly say automatic upload trigger not established | NOT ESTABLISHED |
| A11. Privacy | No new player JSON/UAP copied to repository or CI | No player data added by this task | PASS |

## Gate interpretation

- Historical PASS is scoped to the named 2026-12-06 execution and must not be relabeled as a current-turn pass.
- A1/A3/A6 must pass for a fresh attachment handoff acceptance.
- A7–A9 must pass before the report can be labeled `REPORT_VALIDATED`.
- `SDK_EXECUTED` is permitted only when the SDK processed the current uploaded file and the result is available to Samantha.
- If extraction succeeds but mapping/calculation/report checks remain open, use `REPORT_PARTIAL`.
- If no supported SDK runtime is available, use `BLOCKED_SDK_RUNTIME_UNAVAILABLE`; do not substitute native JSON parsing, Python parsing, or a handwritten parser and call it SDK output.
