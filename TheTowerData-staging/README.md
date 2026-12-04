# TheTowerData — isolated staging copy

This folder preserves the files formerly located under `main:TheTowerData/` for review and testing on `TestAccount`.

The canonical upstream preservation/data layer already exists separately at `TestAccount:TheTowerData/`. This staging copy is intentionally kept separate so that source-branch artifacts can be compared without overwriting the existing TestAccount implementation.

Original source README and artifacts are retained verbatim where copied. See the project changelog, checkpoint, and progress files for migration scope and status.



## Architecture boundary

This is an isolated preservation/review copy on `TestAccount`, not a third environment, hosted service, or player-facing runtime. Upstream snapshots and their original documentation must remain unmodified; Samantha-specific notes belong outside the preserved upstream tree.
