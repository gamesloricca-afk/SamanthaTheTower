# MyTower.app — Farm

**Source theme:** Cross-run farming tracker  
**Inspection date:** 2026-12-05

## Purpose

MyTower describes Farm as a way to track farming runs and watch coins, cells, and progress over time.

The Farm Tracker page describes cross-run macro tracking. It supports adding runs by importing a save and manually adding a Battle Report when a run was not captured through import.

Source: https://mytower.app/farm

## Visible tracker controls and concepts

The inspected page exposes:
- Run list and run count
- Tier filter
- Run type filter
- Text filter
- Show archived
- Pin live run
- Manually add
- Selection controls

The page instructs the user to paste a Battle Report through the manual-add action for runs that were missed.

## Additional metrics and sharing reported by community

A MyTower community announcement reports further Farm Tracker additions:
- Mod shards per hour
- Reroll shards per hour
- Tags that can be used to filter and sort runs
- Run sharing, intended to share recent coins-per-hour results or tournament performance

These are announcement-level findings. The live page's complete metric schema, units, aggregation windows, tag behavior, and share payload were not individually inspected here.

Community discovery source: https://www.reddit.com/r/TheTowerGame/comments/1uyphf5/new-features-and-changes-to-mytowerapp/

## Knowledge value and limits

Potentially useful as a source for farming-history structure and observed run metrics, particularly coins, cells, progression, module shards, and reroll shards over time.

However:
- A tracker record is player/run-specific evidence, not a universal game mechanic.
- Run data should not be added to universal GKB as if it were a game constant.
- Any later analysis should preserve the run's tier, type, date/context, and source of the imported/manual data.
- The page inspected here does not establish the complete metric schema or every aggregation method.
- Shared runs remain observations from a specific player/run and need context before comparison.

## Source

- https://mytower.app/farm
- Community feature announcement: https://www.reddit.com/r/TheTowerGame/comments/1uyphf5/new_features_and_changes_to_mytowerapp/

## Farm Tracker — direct interface recheck

Rechecked route: https://mytower.app/farm (indexed 2026-12-05).

The visible page identifies Farm Tracker as cross-run macro tracking. It supports:
- Importing a save to add runs
- Manually adding a run by pasting a Battle Report through the + Manually add action
- Filtering the run list by Tier and Type
- A further filter/input control
- Showing archived runs
- Pinning a live run

The indexed empty-state example displays Runs (0 of 0) and prompts the user to paste a Battle Report. This is an empty account/session snapshot, not evidence that the tracker has no stored run support.

The direct page excerpt does not reveal the complete run record schema, exact macro metrics, aggregation formulas, archive semantics, or live-run pin behavior. Keep the previously reported module-shards/hour, reroll-shards/hour, tags, and run-sharing items marked as community-announcement leads until their live UI is inspected.

Source: https://mytower.app/farm
