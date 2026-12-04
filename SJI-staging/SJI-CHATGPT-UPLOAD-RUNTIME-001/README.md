# SJI-CHATGPT-UPLOAD-RUNTIME-001

**Status:** ChatGPT-session Python file-inspection probe verified with synthetic input; actual user attachment and TowerSDK execution remain unverified/blocked.  
**Branch:** `TestAccount`  
**Owner function:** SJI  
**Authorization:** Project Owner approval, 2026-12-05

## Objective

Establish what the current ChatGPT session can actually do with a JSON file, without inventing an SDK runtime or introducing a third environment.

## Verified in the current session

- A Python execution tool was available (Python 3.13.5, Linux).
- A temporary synthetic JSON file was created, read back from the session runtime, decoded as UTF-8, and parsed successfully.
- The synthetic probe reported 206 bytes, 7 root fields, 14 JSON nodes, depth 5, and the presence of the three version marker keys.
- The probe did not print or persist account values. The temporary file was removed after the check.
- The helper's 10 unit tests passed in the current ChatGPT Python execution session.

This verifies a synthetic local-file read in the current session. No user-uploaded attachment was supplied during this task, so actual attachment mounting/handoff remains unverified.

## What this does not prove

- It does not execute TowerSDK 0.14.1. TowerSDK is a JavaScript package and no Node/browser runtime was established in the Python execution tool.
- It does not call the GitHub repository code automatically. The GitHub copy remains a separate source until explicitly made available to a runtime.
- It does not prove that all ChatGPT plans, sessions, or user environments expose the same Python capability.
- It does not provide an upload-triggered hook, background process, backend, API, server, database, object storage, or cross-session persistence.
- It does not validate Tower game semantics or establish game-version compatibility.

## Prototype

`upload_probe.py` performs bounded, read-only JSON inspection:
- UTF-8/UTF-8-BOM decoding.
- Strict JSON parsing; duplicate keys and non-standard NaN/Infinity values are rejected.
- Object-root requirement.
- Default 25 MiB byte limit, depth limit 128, and node limit 1,000,000.
- Returns aggregate metadata only; does not return raw content or account values.
- Explicitly sets `sdkExecutionStatus=BLOCKED_SDK_RUNTIME_UNAVAILABLE`.

Run tests:

```bash
python -m unittest discover -s . -p 'test_*.py' -v
```

## Operational status

`CHATGPT_SESSION_PYTHON_FILE_PROBE_VERIFIED / ACTUAL_ATTACHMENT_HANDOFF_UNVERIFIED / TOWER_SDK_EXECUTION_BLOCKED`

The next meaningful live check requires the Project Owner to upload a synthetic Tool Export JSON file in a ChatGPT conversation where Python execution is available. That would test actual attachment handoff. It still would not prove TowerSDK execution; that requires a supported JavaScript runtime or another approved execution route within the two-environment architecture.

## Architecture guardrails

- ChatGPT remains the user-facing interaction and available in-session file inspection environment.
- GitHub remains source, docs, tests and CI only.
- GitHub Actions is not Samantha runtime.
- No personal save data, identifiers or account values are committed to this folder.
- No new branch, backend, API, MCP server, database, object storage, or third environment was created.
- Player-Declared Authority remains the decision authority; file observations are supporting evidence only.
