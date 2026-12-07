# Test Plan — Attachment Handoff and Full Report

## Preconditions

1. A player supplies the intended Tool Export JSON as an attachment in the active supported ChatGPT/Data Analyst session.
2. The pinned TowerSDK 0.14.1 browser bundle and existing runner are available in that same session.
3. The exact attachment is identified; record filename and byte size in the private session only.
4. Do not publish the save, UAP, screenshots, account identifiers, or derived player values to GitHub.

## Execution sequence

1. Confirm the current attachment is accessible as bytes. Do not use a historical file path as a substitute.
2. Extract/use the pinned `sji-towersdk-browser.mjs` bundle and invoke the existing runner in bundle mode, or call the public `readSjiBrowserExport(new Blob([bytes]))` API.
3. Retain the exact returned envelope and inspect `sdkRoot` and `extracts`; do not rename or normalize the UAP.
4. Confirm all seven documented extractors completed and preserve any warnings/errors/partial results.
5. Hand the actual returned UAP to Samantha in the active analysis context.
6. Resolve report values using the matching pinned SDK source/catalog. Record exact paths and functions privately in the report working notes; do not invent mappings.
7. Inspect all saved presets for Cards, Workshop/Workshop+, Bots, Modules, and Guardian, plus Global Presets. Reconcile run configuration only where data supports it.
8. Render the exact ten report sections in the specified order and in one response.
9. Execute every applicable item in REPORT-VALIDATION-CHECKLIST.md. Keep unavailable/ambiguous values visible.
10. Assign `SDK_EXECUTED` only after the current file was actually processed. Assign `REPORT_VALIDATED` only if all applicable report checks pass; otherwise `REPORT_PARTIAL`.

## Negative and safety checks

- If the attachment is missing, stop before reader invocation and record BLOCKED.
- If the SDK bundle/API fails, record SDK_EXECUTION_FAILED; do not substitute another parser.
- If no supported runtime is available, record BLOCKED_SDK_RUNTIME_UNAVAILABLE.
- If a field path, catalog entry, slot order, or formula is uncertain, retain supported source values and mark interpretation unverified.
- Never infer units, suffixes, timestamps, duration, or percentage.
- Preserve null, false, zero, empty string, and empty array distinctly.
- Do not infer automatic upload triggering from a manually invoked reader.
- Do not commit player data or UAP to the repository.

## Acceptance

The end-to-end task passes only when the current attachment has been processed by the pinned SDK, the exact UAP is available to Samantha, the complete ten-section report is rendered, and the applicable checklist passes. Historical runtime evidence and synthetic UO-11 cases are supporting evidence only, not substitutes for this execution.
