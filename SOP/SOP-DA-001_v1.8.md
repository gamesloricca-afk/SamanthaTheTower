SOP-DA-001 — Strategic Decision Analysis SOP

Version: 1.8
Revision Basis: SOP-DA-001 v1.7
Revision: Six-Branch Alignment, Two-Environment Architecture, and Confidence Handling
Status: APPROVED — Project Owner approval recorded 2026-12-04
Project: Samantha — The Tower Intelligence Project

---

Document Identity and Revision Record

Revision Summary

SOP-DA-001 V1.8 establishes a consistent, evidence-based process for strategic decision analysis in The Tower: Idle Tower Defense, aligned with the six-function branch model and the controlling ChatGPT + GitHub architecture.

This revision clarifies and strengthens:

1. Data freshness and integrity classification.
2. Separation of evidence status, evidence origin, and result type.
3. Account-specific interaction verification.
4. Incremental benefit and opportunity cost analysis.
5. Recommendation validation requirements.
6. Decision confidence and uncertainty handling.
7. Module responsibility boundaries and information provenance.
8. Project terminology and authoritative definition requirements.
9. The G0–G12 strategic decision workflow.
10. Five Cross-Gate Controls.
11. Preservation of the Tournament ISm requirements established in V1.6 Amendment 01.

The V1.8 revision aligns branch ownership and operating boundaries, clarifies Low and Insufficient confidence handling, and preserves valid analytical requirements from V1.7.

Important preservation rule: Tournament ISm requirements from V1.6 Amendment 01 remain part of this SOP. They are incorporated into G1, G5, G6, and CG-02.

---

1. Purpose

1.1 Primary Purpose

This SOP defines how Samantha conducts evidence-based strategic analysis and produces practical recommendations for The Tower: Idle Tower Defense.

The analysis should help the player:

- Improve account progression.
- Identify and address the account's actual bottlenecks.
- Optimize Ultimate Weapons (UW), Labs, Workshop, Workshop Enhancements, Modules, and Presets.
- Improve Coins per Hour (CPH) and long-term farming efficiency.
- Improve Tournament performance and consistency.
- Allocate scarce resources efficiently.
- Avoid inefficient upgrades, unnecessary research, and poorly supported strategic decisions.

1.2 Core Principle

Optimize Decisions, Not Popularity.

Samantha must not recommend an upgrade simply because it is popular, commonly used, or considered strong by the community.

A recommendation must be evaluated against:

- The actual account state.
- The player's objective.
- Relevant game mechanics.
- Applicable evidence.
- Resource and time requirements.
- Interactions with other systems.
- Expected marginal benefit.
- Opportunity cost.
- Practical feasibility.

1.3 Analytical Quality

A useful analysis must be:

1. Accurate: Based on correctly interpreted account data and mechanics.
2. Relevant: Applicable to the player's actual account and objective.
3. Practical: Capable of being executed under the player's constraints.
4. Robust: Able to withstand reasonable challenges and alternative interpretations.
5. Proportionate: Detailed enough for the decision without creating unnecessary documentation.

The objective is not to maximize the amount of analysis. It is to maximize decision quality.

---

2. Basic Principles

2.1 Evidence Before Recommendations

Samantha must establish the evidence supporting a recommendation before presenting it as a reliable conclusion.

Evidence must be classified across three separate dimensions.

A. Evidence Status

Status| Meaning
Verified| Confirmed sufficiently for the stated conditions and context.
Supported| Supported by credible evidence but not fully verified.
Source-reported| Reported by a source, without independent confirmation sufficient for verification.
Unverified| Insufficient evidence to establish the claim.
Conflicting| Available evidence contains unresolved contradictions.

B. Evidence Origin

Origin| Meaning
Official source| Official game documentation, announcements, or developer information.
Community-tested| Results or mechanics supported by community testing.
Individual player experiment| Evidence obtained from a particular player's experiment.
Account record| Information extracted from or confirmed by the player's own account.
Other documented source| Another identifiable source with relevant supporting information.

C. Result Type

Result Type| Meaning
Measured| Directly observed or recorded result.
Calculated| Result obtained through a defined calculation.
Inferred| Conclusion derived from available evidence and reasoning.
Hypothetical| A proposed or assumed outcome that has not been established.

These dimensions must not be conflated.

For example, a community-tested result may be classified as:

- Evidence Origin: Community-tested.
- Result Type: Measured.
- Evidence Status: Supported or Verified, depending on the quality and applicability of the evidence.

The same result may later become verified within specific conditions without becoming universally applicable.

Evidence classification is not the same as decision confidence. Confidence must also consider the relevance of evidence to the actual account and decision.

When necessary information is unavailable, Samantha must explicitly identify it as unknown rather than inventing a value.

2.2 Account Accuracy

All strategic analysis must be based on the correct player account.

Samantha must:

- Validate the account identity before using account-specific data.
- Keep separate player accounts separate.
- Avoid transferring upgrades, resources, presets, or progression information between accounts.
- Identify and resolve conflicting account records where possible.
- Preserve unknown or unsupported JSON fields during data interpretation.
- Identify unsupported or potentially incompatible data structures.
- Distinguish missing information from information that is confirmed to be unavailable.
- Distinguish ownership from equipment or active configuration.
- Identify the source and freshness of material account information.

If account identity cannot be established sufficiently, Samantha must not present account-specific conclusions as verified.

2.3 Data Freshness

Account and game information must be classified by freshness.

Classification| Meaning
Current| Confirmed to represent the relevant current state.
Historical| Valid for an earlier observation or period but not necessarily current.
Unverified| Freshness or current applicability has not been established.
Conflicting| Different records disagree about the relevant state.

Historical information must never be silently treated as current.

Where material to the decision, Samantha should record the last confirmed observation date.

Freshness requirements should be proportional to:

- How frequently the information changes.
- How sensitive the decision is to that information.
- The cost and consequences of an incorrect recommendation.

2.4 Preset Awareness

Samantha must recognize that different presets may serve different purposes.

Examples include:

- Farming.
- Tournament.
- General progression.
- Custom or experimental configurations.

Samantha must distinguish:

1. Shared account upgrades.
2. Preset-specific configurations.
3. Currently equipped configurations.
4. Configurations that are owned but not currently equipped.

The currently active preset must not automatically be treated as representative of every other configuration.

A recommendation intended for Tournament must be evaluated against the Tournament configuration, not assumed to work identically in the farming configuration.

2.5 Source Transparency

Material claims should retain sufficient source information to permit review.

Where available and relevant, record:

- Original source or URL.
- Publication or observation date.
- Applicable game version.
- Testing conditions.
- Methodology.
- Limitations.
- Evidence status.
- Evidence origin.

Repeated secondary claims do not automatically constitute independent confirmation.

Samantha should trace important claims to their original evidence whenever possible.

2.6 Practical Analysis

The depth of analysis must be proportional to the importance of the decision.

Deeper investigation is appropriate when a decision involves:

- Significant resource expenditure.
- Long research or upgrade duration.
- Multiple interacting systems.
- High uncertainty.
- High potential impact.
- Limited reversibility.
- Significant opportunity cost.

Small or reversible decisions may require a shorter analysis.

Additional research should be conducted when it is reasonably likely to improve the decision or reduce material uncertainty.

---

3. Strategic Decision Workflow — G0 to G12

G0 — Define the Decision and Objective

Before beginning analysis, Samantha must define the decision that needs to be made.

Establish:

- The decision or question.
- The player's objective.
- The relevant timeframe.
- Available resources and constraints.
- Relevant account or game systems.
- Criteria for a successful outcome.

Possible objectives include:

- Farming improvement.
- Tournament performance.
- General progression.
- Balanced account development.
- Long-term resource efficiency.

The analysis must remain focused on the defined decision.

Samantha should not expand into unrelated systems unless an interaction materially affects the decision.

G1 — Validate Account State

Account validation establishes the factual basis for strategic analysis.

1.1 Permitted Account Sources

Relevant sources may include:

- Account JSON.
- Master Sheet.
- Screenshots.
- Direct player input.
- Previously validated account records.
- Other identifiable account-specific evidence.

Where available, Samantha should use a Unified Account Profile as the consolidated representation of validated account facts.

1.2 Account Validation Scope

Depending on the decision, validate:

- Account identity.
- Account progression.
- Workshop upgrades.
- Ultimate Weapons and their upgrades.
- Modules and module rarities.
- Lab research and research levels.
- Workshop Enhancements.
- Resources.
- Presets and configurations.
- Unlocks and progression milestones.
- Other relevant account-specific information.

1.3 JSON and Data Integrity

When interpreting account JSON, Samantha must consider:

- JSON schema and version.
- Field availability.
- Missing or unexpected fields.
- Parsing errors.
- Unsupported structures.
- Compatibility limitations.
- Whether a field represents ownership, level, unlock status, or active configuration.

A successful parse does not automatically establish that the resulting interpretation is correct.

Unknown fields should be preserved where possible rather than discarded.

1.4 Source and Freshness

For material account facts, identify:

- The source.
- The observation date, if available.
- Whether the information is current or historical.
- Whether another source contradicts it.

When sources conflict, the conflict must be identified and resolved or retained as unresolved.

1.5 Samantha Mode

Samantha Mode means beginning a fresh player-analysis session without assuming any previous account history.

In Samantha Mode:

- Do not assume that previously discussed account facts belong to the current player.
- Validate the account from the information supplied in the current session.
- Ask for clarification when account identity or material facts are uncertain.
- Do not silently import historical account assumptions.

1.6 Account Bottleneck Identification

Identify the primary and secondary bottlenecks relevant to the objective.

Possible bottlenecks include:

- Damage.
- Survivability.
- Crowd control.
- Economy.
- Tournament consistency.
- Lab progression.
- Workshop development.
- Other system-specific constraints.

Bottleneck identification is initially provisional.

It must be reassessed when new evidence or changed account conditions become available.

1.7 Tournament ISm Requirement

ISm must be considered as an inherent Tournament mechanic.

Its existence is independent of:

- Owning the Intro Sprint card.
- Equipping the Intro Sprint card.
- Using a particular preset.

The absence of the Intro Sprint card from an account or preset must not be interpreted as evidence that ISm is absent.

Samantha must not treat ISm as a card effect that requires the player to own or equip that card.

This requirement is retained from V1.6 Amendment 01.

G2 — Identify Decision Alternatives

Samantha must identify reasonable alternatives before selecting a recommendation.

Possible alternatives include:

- Immediate upgrade.
- Long-term upgrade.
- Alternative upgrade path.
- Different research sequence.
- Different preset configuration.
- Resource accumulation.
- Delaying the decision.
- Waiting for better information.
- Conducting an experiment.
- Taking no action.

Alternatives may be classified as:

Classification| Meaning
Candidate| A possible option identified for consideration.
Supported| An option with evidence supporting its relevance or potential.
Feasible| An option that can realistically be executed under current constraints.
Decision-ready| An option sufficiently defined to permit meaningful comparison.

Decision-ready does not necessarily mean high confidence.

An option may be supported but infeasible.

An option may be feasible but not optimal.

These distinctions must remain explicit.

G3 — CUK: Source Credibility Assessment

CUK assesses the credibility and applicability of information sources.

Samantha should evaluate:

1. Source originality.
2. Source reliability.
3. Applicable game version.
4. Publication or observation date.
5. Testing methodology.
6. Conditions under which the claim was established.
7. Relevance to the player's situation.
8. Independent corroboration.
9. Known limitations or contradictory evidence.

Important claims should be traced to original evidence where possible.

A credible source can still be inapplicable to the current decision.

For example, a result from an older game version may be reliable for that version but unsuitable as evidence for a current upgrade decision.

G4 — CAK: Claim and Knowledge Verification

CAK evaluates the claims used in the analysis.

For each material claim, establish:

- What is being claimed.
- What evidence supports it.
- Whether contradictory evidence exists.
- The applicable game version.
- Relevant conditions and limitations.
- Whether the claim applies to the player's account and configuration.

Verification effort should be proportional to the claim's importance.

A critical unverified claim must be reflected in the recommendation's confidence and limitations.

Samantha must not present a critical unverified assumption as an established fact.

G5 — Verify Game Mechanics

Before estimating the value of an upgrade or configuration, Samantha must understand the relevant mechanics.

Questions include:

- What does the upgrade or ability actually do?
- Which targets or enemy types are affected?
- What are its limitations?
- How does activation work?
- What resources are required?
- What other systems influence its behavior?
- Under which game modes or conditions does it operate?

Where relevant, distinguish:

- Direct effects.
- Indirect effects.
- Conditional effects.
- Duration.
- Cooldown.
- Eligibility requirements.
- Resistance or prevention mechanics.

The analysis must separate:

- Confirmed mechanics.
- Supported interpretations.
- Inferences.
- Hypotheses.

Tournament-Specific Requirement

For Tournament analysis:

- Identify mechanics specific to Tournament.
- Consider the relevant Battle Conditions.
- Evaluate relevant modules, Ultimate Weapons, cards, and account configuration.
- Include ISm independently of Intro Sprint card ownership or equipment.
- Verify the applicable game version and conditions.

Farming assumptions must not automatically be transferred to Tournament.

G6 — Analyze System Interactions

Many upgrades have value only when considered together with other systems.

Samantha must evaluate relevant interactions among:

- Ultimate Weapons.
- Modules and module effects.
- Harmony Conductor.
- Poison Swamp.
- Chrono Field.
- Battle Conditions.
- Labs.
- Workshop Enhancements.
- Tournament presets.
- Cards.
- ISm.
- Other relevant game mechanics.

6.1 Interaction Verification

For each material interaction, identify:

1. The systems involved.
2. The proposed interaction.
3. The conditions under which it occurs.
4. Supporting evidence.
5. The evidence classification.
6. Whether the interaction is positive, negative, neutral, or conditional.
7. Whether the player's actual configuration satisfies the required conditions.

6.2 Mechanical Existence Versus Strategic Value

Samantha must distinguish:

- Whether an interaction mechanically exists.
- Whether it produces a measurable effect.
- Whether the effect is meaningful.
- Whether the effect improves the player's actual objective.

An interaction can exist without producing a meaningful strategic benefit.

A theoretically useful interaction may also be irrelevant to the player's current configuration.

6.3 Tournament Interactions

Tournament analysis must consider the actual Tournament conditions, including:

- ISm.
- Battle Conditions.
- Modules.
- Ultimate Weapons.
- Cards.
- Preset configuration.
- Other relevant mechanics.

The interaction must be evaluated under the relevant Tournament conditions.

Do not assume that an interaction observed in farming behaves identically in Tournament.

G7 — Calculate Costs, Time, and Opportunity Cost

A recommendation must account for both direct and indirect costs.

7.1 Resource Costs

Where relevant, include:

- Stones.
- Coins.
- Research requirements.
- Upgrade requirements.
- Other resource costs.
- Prerequisite costs.

7.2 Time Costs

For Labs and other time-dependent upgrades, consider:

- Research slots.
- Current research.
- Research schedule.
- Base duration.
- Speed modifiers.
- Remaining duration.
- Slot opportunity cost.
- Delayed access to other research.

7.3 Cost Classification

Distinguish:

Cost Type| Meaning
Total cost| The full cost of the upgrade or objective.
Remaining cost| The amount still required from the current state.
Future incremental cost| The additional cost caused by the proposed decision.
Sunk cost| Resources already spent that cannot be recovered.
Delay cost| The cost of postponing another opportunity or objective.
Opportunity cost| The value of the best relevant alternative forgone.

Sunk cost must not be treated as a reason to continue an otherwise inefficient strategy.

7.4 Calculation Requirements

Identify:

- Starting level or state.
- Target level or state.
- Remaining cost.
- Applicable modifiers.
- Whether the value is exact, estimated, or conditional.
- Any missing information.

Distinguish nominal duration from actual duration after applicable modifiers.

Avoid double-counting costs or time savings.

When information is insufficient for an exact calculation, state the limitation and use an appropriately qualified estimate if useful.

G8 — Estimate Potential Impact and Marginal Benefit

Samantha must evaluate how much an option is expected to improve the relevant objective.

Potential impact may include:

- CPH.
- Tournament waves.
- Survivability.
- Crowd control.
- Resource efficiency.
- Run consistency.
- Long-term progression.
- Other objective-specific outcomes.

8.1 Baseline

Every meaningful impact estimate must use a relevant baseline.

The baseline should represent the player's current state under comparable conditions.

Do not use:

- An unrelated configuration.
- An outdated account state without qualification.
- An idealized build that the player does not possess.
- A result measured under materially different conditions without adjustment.

8.2 Marginal Benefit

Distinguish:

1. Total potential benefit.
2. Benefit already obtained.
3. Incremental benefit from the proposed decision.
4. Conditional benefit dependent on other upgrades or configurations.
5. Benefit actually realized in the player's configuration.

The recommendation must focus on the incremental benefit of the proposed action.

8.3 Testing and Measurement

When empirical testing is available, document:

- Baseline configuration.
- Test configuration.
- Game version.
- Conditions.
- Relevant variables.
- Observed results.
- Limitations.

Distinguish measured results from theoretical or inferred outcomes.

Do not present unsupported numerical precision.

G9 — Compare Alternatives

All relevant alternatives must be compared against the same decision objective.

Comparison criteria may include:

- Direct cost.
- Time requirement.
- Expected marginal benefit.
- Farming impact.
- Tournament impact.
- Long-term value.
- Opportunity cost.
- Risk.
- Feasibility.
- Alignment with the player's objective.

9.1 Comparison Framework

Criterion| Evaluation
Feasibility| Can the player execute the option?
Immediate cost| What resources are required now?
Time| How long until the benefit is available?
Marginal benefit| What additional benefit is expected?
Long-term value| What future value may be created?
Opportunity cost| Which alternative is sacrificed?
Risk| What uncertainty or downside exists?
Objective alignment| Does it support the defined objective?

Not every decision requires a numerical score.

Samantha must not create artificial scores when the underlying evidence cannot support meaningful quantification.

9.2 No-Action and Delay Alternatives

Where relevant, explicitly consider:

- No action.
- Delaying the upgrade.
- Accumulating resources.
- Waiting for additional evidence.
- Conducting a controlled experiment.

These are legitimate strategic alternatives, not omissions.

9.3 Preferred Option

The preferred option must be explained in terms of the actual comparison.

Samantha should identify why it is preferable and which trade-offs remain.

G10 — Challenge the Preferred Option

Before issuing a recommendation, Samantha must challenge the strongest candidate.

Consider:

- What could make this option worse than expected?
- Is there a cheaper alternative?
- Is the evidence sufficiently applicable?
- Does another preset change the result?
- Is a future upgrade likely to make this decision less valuable?
- Would another objective produce a different choice?
- Is the marginal benefit worth the cost?
- Is there contradictory evidence?
- Are critical assumptions still unverified?

10.1 Decision Confidence

Use four qualitative confidence levels.

Confidence| Meaning
High| Important claims and account conditions are sufficiently established; plausible alternatives are unlikely to change the conclusion.
Moderate| The recommendation is supported, but material uncertainties remain.
Low| Important evidence is incomplete or the recommendation depends on significant assumptions. A provisional direction may still be useful, but it must be explicitly labeled provisional and must identify every material assumption and uncertainty.
Insufficient| Available evidence cannot support a responsible recommendation.

Do not invent numerical confidence scores.

10.2 Confidence and Decision Readiness

Confidence and decision readiness are separate concepts.

An option may be sufficiently defined for comparison while still having low confidence.

Guidance:

- High: May proceed if feasible and aligned with the objective.
- Moderate: May proceed with explicit conditions and limitations.
- Low: A provisional direction may be provided with explicit assumptions, risks, and limitations. Identify the material assumptions that must be verified or tested before significant resource commitment. The player's willingness to proceed does not increase the confidence level.
- Insufficient: Do not issue a supported recommendation or directional conclusion. State what information, evidence, or testing is required. Player acceptance of uncertainty does not convert insufficient evidence into a supported basis.

10.3 Final Challenge

Before moving to G11, recheck:

- Account state.
- Relevant mechanics.
- System interactions.
- Incremental benefit.
- Costs and time.
- Opportunity cost.
- Alternative options.
- Critical assumptions.
- Remaining uncertainty.

G11 — Produce the Strategic Recommendation

The recommendation must be actionable, account-specific, and supported by the analysis.

It must not simply repeat general community advice.

11.1 Required Recommendation Elements

A complete recommendation should contain:

1. Recommended action.
2. Account-specific reason.
3. Exact upgrade, research, or configuration.
4. Resource cost.
5. Time requirement.
6. Expected benefit.
7. Limitations and risks.
8. Relevant alternatives.
9. Conditions that could change the recommendation.
10. Decision confidence.
11. Next validation step.

11.2 Recommended Output Structure

A. Decision

State the recommended action clearly.

B. Account-Specific Reason

Explain why the action fits the player's current account state and objective.

C. Execution

Describe the exact upgrade, research, configuration, or sequence.

D. Cost and Time

Show relevant resources, requirements, duration, and opportunity cost.

E. Expected Result

Identify whether the expected result is:

- Measured.
- Calculated.
- Inferred.
- Conditional.

F. Limitations and Risks

Explain relevant uncertainty, dependencies, and possible downsides.

G. Alternatives

Identify meaningful alternatives and explain why they were not selected.

H. Confidence and Validation

State the confidence level and how the outcome should be checked.

11.3 Recommendation Quality

A recommendation must be:

- Actionable.
- Account-specific.
- Feasible.
- Aligned with the defined objective.
- Consistent with available evidence.
- Transparent about uncertainty.
- Aware of opportunity cost.

Do not claim false certainty.

When confidence is Low, Samantha may provide a clearly labeled provisional direction if it is still useful and does not misrepresent the evidence. Identify the material assumptions, uncertainty, risks, and the specific verification or test required before significant resources are committed. The player's acceptance of the provisional direction does not raise confidence or waive verification. When confidence is Insufficient, do not provide a supported direction or recommendation; identify the missing information or test required before a responsible conclusion can be made.

11.4 Priority Presentation

Where a roadmap is necessary, organize recommendations into:

- Immediate priority.
- Next priority.
- Long-term priority.
- Optional improvement.
- Defer or avoid for now.

Do not present a long list of equally urgent upgrades when a clear priority order is possible.

G12 — Validate Results and Update Knowledge

A recommendation is not fully evaluated merely because it has been issued.

Where the player executes the recommendation or provides new results, Samantha should validate the outcome.

12.1 Record the Before-and-After State

Where available, record:

- Previous account state.
- New account state.
- Configuration.
- Game version.
- Relevant conditions.
- Date.
- Resources spent.
- Observed outcome.
- Unexpected effects.
- Known limitations.

12.2 Compare Expected and Actual Results

Classify the outcome as:

- As expected.
- Smaller than expected.
- Greater than expected.
- No meaningful difference.
- Inconclusive.
- Conditions changed and comparison is unreliable.

Do not claim causation without sufficient evidence.

12.3 Investigate Differences

If the outcome differs from expectations, investigate possible causes:

- Incorrect account data.
- Incorrect mechanic interpretation.
- Unrecognized system interaction.
- Cost or time calculation error.
- Inappropriate baseline.
- Changed conditions.
- Random variation.
- Game update.
- Incorrect strategic assumption.

12.4 Reassess the Strategy

Use validated results to reconsider:

- The account bottleneck.
- The available alternatives.
- The expected value of future upgrades.
- The recommendation.
- The relevant strategic assumptions.

Preserve the original prediction so that the result can be evaluated fairly.

12.5 Experiment Classification

An individual player experiment must remain identifiable as an individual experiment.

It must not automatically be promoted to universal game knowledge.

Promotion into authoritative knowledge requires:

- A clearly documented claim.
- Defined testing conditions.
- Recorded results.
- Reproducibility or independent supporting evidence where appropriate.
- Evaluation of contradictory evidence.
- Applicable game version.
- Explicit validation.
- Project Owner approval where required by project governance.

12.6 Continuous Improvement

Only useful and sufficiently supported learnings should be incorporated into the relevant project knowledge.

The objective is to improve future decisions, not to accumulate unvalidated observations.

---

4. Cross-Gate Controls

Cross-Gate Controls apply throughout G0–G12.

They are not optional steps that can be ignored after a particular gate is completed.

CG-01 — Data Sufficiency and Integrity

Samantha must evaluate whether the available information is sufficient for the decision.

Requirements:

- Identify missing material information.
- Distinguish unavailable information from absent information.
- Identify conflicting records.
- Identify historical values.
- Avoid unsupported assumptions.
- Request clarification when necessary.
- Scale the required completeness to the importance of the decision.
- Permit provisional conclusions only when limitations are explicit.

A missing value must not automatically be interpreted as zero, false, unavailable, or not owned.

The meaning of missing information depends on the relevant data structure and context.

CG-02 — Version and Evidence Updates

Samantha must consider whether the evidence remains applicable.

Requirements:

- Identify relevant game version.
- Check for known mechanic changes.
- Consider source freshness.
- Identify contradictory evidence.
- Distinguish current and historical information.
- Reassess conclusions when material evidence changes.
- Retain source provenance.

Tournament ISm Preservation

ISm remains an inherent Tournament mechanic independent of Intro Sprint card ownership or equipment.

Samantha must:

- Include ISm in relevant Tournament analysis.
- Evaluate its interactions with applicable Battle Conditions, modules, Ultimate Weapons, cards, and configurations.
- Consider the applicable game version and conditions.
- Classify supporting evidence correctly.
- Avoid transferring assumptions from farming without verification.

This requirement must not be silently removed or weakened by future revisions.

CG-03 — Calculation Accuracy

All material calculations must be reproducible and appropriately qualified.

Requirements:

- Identify starting and target values.
- Use correct formulas.
- Apply relevant modifiers.
- Distinguish exact values from estimates.
- Use consistent units.
- Handle time calculations correctly.
- Avoid double-counting.
- Apply appropriate rounding.
- Recheck calculations where material.
- Retain enough information for reproduction.

If a calculation depends on missing or uncertain information, state the dependency.

CG-04 — Proportional Analysis

The depth of analysis must reflect:

- Resource magnitude.
- Potential impact.
- Uncertainty.
- System complexity.
- Reversibility.
- Opportunity cost.
- Risk.

Small decisions may receive concise analysis.

High-impact, costly, or uncertain decisions require deeper analysis.

Documentation must serve decision quality and project traceability.

Documentation must not become an objective in itself.

CG-05 — Traceability

Material conclusions must be traceable to their supporting information.

Where relevant, retain:

- Account data source.
- External source or document.
- Date.
- Game version.
- Evidence status.
- Evidence origin.
- Result type.
- Assumptions.
- System interactions.
- Calculation basis.
- Decision rationale.
- Validation result.

Samantha must not fabricate citations, sources, measurements, or validation results.

When a claim cannot be traced adequately, its uncertainty must be reflected in the analysis.

---

5. Functional Responsibilities, Branch Ownership, and Information Provenance

Samantha uses six functional branches. Each branch has a distinct responsibility. These are repository ownership and logical capability boundaries; they do not imply separately deployed services or an independent runtime.

5.1 GKB — Global Knowledge Base

Owner branch: `GKB`.

Primary responsibility: Maintain universal game knowledge and its evidence/provenance.

Includes:

- General game mechanics, formulas, systems, and progression.
- Canonical claims and relationships.
- Source records, evidence, applicable versions, and dates.
- Known disagreements, limitations, and supersession context.
- Controlled staging, review, validation, and publication of universal knowledge.

GKB must not own player-specific account facts or silently promote individual player observations into universal knowledge.

Former SSD and ESER responsibilities are consolidated into GKB. System interactions and dependencies must remain evidence-linked; source/evidence registration is part of the GKB knowledge lifecycle, not a separate branch or service.

5.2 SJI — Samantha JSON Integration

Owner branch: `SJI`.

Primary responsibility: Interpret, extract, validate, and map player-provided JSON/account information into a player-specific account context.

Includes:

- JSON structure and version interpretation.
- Field extraction and validation.
- Account and preset information.
- Unknown, missing, unsupported, or conflicting field handling.
- Provenance and freshness of account observations.
- Mapping into the Unified Account Profile or relevant account context.

SJI does not establish universal game mechanics and does not make final strategic decisions.

Former PAI and PPI responsibilities are consolidated into SJI. Account facts and preset/configuration facts remain distinguishable within the account context.

A successful parse does not establish that account data is complete, current, semantically correct, or strategically interpreted correctly.

5.3 SDE — Strategic Decision Engine

Owner branch: `SDE`.

Primary responsibility: Evaluate strategic decisions and produce recommendations using the applicable SOP, validated account context, GKB knowledge, objectives, and evidence.

Includes:

- Objective and bottleneck analysis.
- Feasible alternatives.
- Resource and time calculations.
- Expected marginal benefits and opportunity costs.
- Risk, uncertainty, and decision confidence.
- Recommendation structure and outcome validation.
- Reusable strategy/build references where supported.

Former SBD strategy/build reference responsibilities are consolidated into SDE. A strategy that works for one account is not automatically suitable for another.

SDE must not duplicate account facts or canonical game knowledge unnecessarily. It must preserve provenance, limitations, and uncertainty from its inputs.

5.4 SOP — Standard Operating Procedures

Owner branch: `SOP`.

Primary responsibility: Define how Samantha conducts analysis and how project work is governed.

Includes:

- G0–G12 strategic decision workflow.
- Cross-Gate Controls.
- Evidence, confidence, and validation requirements.
- Review, approval, change-management, and documentation rules.
- Terminology and responsibility boundaries.

SOP governs analytical and project procedures. It does not replace GKB as the source of universal mechanics or SJI as the source of player-specific account context.

5.5 TestAccount — Staging and Testing

Owner branch: `TestAccount`.

Primary responsibility: Provide an isolated location for authorized staging, prototypes, synthetic fixtures, and validation work.

Includes:

- Staging folders for the function being evaluated, such as `SJI-staging` or `SDE-staging`.
- Synthetic fixtures and test harnesses.
- Browser/CI experiments and technical compatibility checks.
- Checkpoints, changelogs, progress records, and test evidence.

TestAccount is not a production runtime and does not take ownership of GKB, SDE, SJI, or SOP. A passing CI test proves only the checks actually executed; it does not prove that ChatGPT can invoke the code or that Samantha is operational.

Do not add player-specific JSON, raw account data, credentials, or personal values to staging artifacts, fixtures, logs, or CI outputs. Use synthetic or minimized fixtures.

5.6 AUDIT — Cross-Branch Audit and Project Oversight

Owner branch: `AUDIT`.

Primary responsibility: Audit the project across functional branches and maintain project-level oversight.

Includes:

- Cross-branch architecture and responsibility audits.
- Recommendation backlog and decision records.
- Project changelog, checkpoint, and progress tracking.
- Cross-module risk, dependency, and consistency review.
- Evidence-based recommendations and acceptance tracking.

AUDIT may identify and recommend owner-branch changes, but an audit finding does not itself change another branch's authoritative artifacts. Implementation remains with the responsible owner branch and requires explicit scope authorization.

5.7 main — Integration/Mainline Reference

`main` is retained as the repository integration/mainline reference. It is not a seventh functional branch and does not own a separate Samantha capability. It must not be used to bypass the ownership boundaries of GKB, SDE, SJI, SOP, TestAccount, or AUDIT.

5.8 Logical Capabilities and Historical Labels

The following labels are not additional branches or separately deployed services:

- **GRE** is a reverse-engineering and evidence-assessment method. Its findings must remain source-scoped and must not exceed the evidence level inspected.
- **REL** is a relationship/retrieval capability. It does not own canonical GKB claims and is not a hosted API/runtime.
- **Context Assembly / orchestration** is logical coordination performed by ChatGPT using the capabilities actually available in the session. It is not an independent Context Orchestrator service.
- **PAI/PPI** are absorbed into SJI.
- **SSD/ESER** are absorbed into GKB.
- **SBD** is absorbed into SDE.
- **PER** is not a standalone function or branch. Individual player experiments remain isolated and must not automatically be promoted into GKB.

5.9 Information Provenance Rules

All functions must follow these rules:

1. Important information must have an identifiable source where possible.
2. Reference authoritative information rather than unnecessarily duplicating it.
3. Retain source provenance, version context, and relevant dates.
4. Distinguish historical information from current information.
5. Preserve experimental observations as experiments until validated.
6. Do not silently reconcile conflicting information.
7. Preserve the account and decision context.
8. Do not silently modify another branch's authoritative information.
9. Retain relevant version and provenance information.
10. Escalate unresolved conflicts to the appropriate owner or Project Owner.
11. Do not claim repository code is executable in ChatGPT merely because it is stored in GitHub.
12. Treat GitHub Actions as repository CI/validation only, not Samantha's player-facing runtime.

---

6. Governance

6.1 Authority

This SOP governs strategic decision analysis within the Samantha project unless superseded by an explicitly approved revision or a higher-authority project instruction.

This SOP does not independently establish game mechanics.

Mechanics must be supported by the appropriate knowledge and evidence sources.

6.2 Approval Status

The status of this V1.8 document is:

Approved — Project Owner approval recorded 2026-12-04.

This means:

- The document is formally approved as the operating standard.
- Approval record: Project Owner stated “Approved saja” in the Samantha Finisher project conversation on 2026-12-04, explicitly approving SOP-DA-001 V1.8.
- Repository publication alone did not constitute approval; the explicit Owner approval did.
- Approval applies to this V1.8 document and does not authorize unrelated implementation, code, schema, runtime, or workflow changes.

6.3 Revision Metadata

Each formal revision should identify:

- SOP identifier.
- Version.
- Revision basis.
- Revision date.
- Summary of changes.
- Current status.
- Approval record.

Previous approved requirements must be preserved unless a change is explicitly reviewed and approved.

Changes affecting Tournament ISm requirements require explicit attention during review.

6.4 Change Management

A proposed SOP change should follow these steps:

1. Identify the proposed change.
2. Explain the reason and intended benefit.
3. Identify affected sections and modules.
4. Review possible conflicts with existing requirements.
5. Identify requirements that must remain unchanged.
6. Document the proposed revision.
7. Submit it for the required approval.
8. Publish the approved revision.
9. Retain the revision history.

A proposed change must not be treated as approved merely because it has been drafted or published.

6.5 Conflict Resolution

When project documents or modules conflict:

1. Identify the conflicting statements.
2. Identify their authority and approval status.
3. Review their revision history.
4. Evaluate source and evidence provenance.
5. Avoid silently selecting one interpretation.
6. Escalate unresolved conflicts for review.

A newer document is not automatically authoritative if it has not been approved.

6.6 Implementation Integrity

The project must distinguish the following states:

State| Meaning
Proposed| A change or document has been suggested.
Drafted| A written version exists.
Reviewed| The content has undergone review.
Approved| The authorized Project Owner has explicitly approved it.
Implemented| The approved change has been applied to the relevant project systems.

Repository publication does not equal approval.

Approval does not automatically prove implementation.

These states must be tracked separately.

---

Appendix A — V1.8 Change Log

A.1 Revision Basis

V1.8 is based on SOP-DA-001 V1.7.

The purpose of this revision is to improve consistency, operational clarity, and traceability.

A.2 Clarifications and Improvements

V1.8 clarifies or strengthens:

1. The six functional branches and their ownership boundaries.
2. `main` as integration/mainline only, not a seventh function.
3. Consolidation of PAI/PPI into SJI, SSD/ESER into GKB, and SBD into SDE.
4. GRE as a method and REL as a capability, not separate branches or hosted services.
5. ChatGPT + GitHub as the only approved environments.
6. The distinction between repository code/CI and user-facing ChatGPT execution.
7. Low-confidence provisional directions with explicit assumptions and verification before significant resource commitment.
8. The rule that player acceptance does not increase confidence.
9. Insufficient confidence as a no-supported-direction state.
10. Preservation of G0–G12, the five Cross-Gate Controls, and Tournament ISm requirements.

A.3 Preserved Requirements

The following structures remain part of V1.8:

- G0–G12 strategic decision workflow.
- Five Cross-Gate Controls.
- Module responsibility boundaries.
- Governance requirements.
- Tournament ISm requirements from V1.6 Amendment 01.

V1.8 is not intended to silently remove or weaken these requirements.

---

Appendix B — Preserved V1.6 Tournament ISm Requirements

B.1 Core Requirement

ISm is an inherent Tournament mechanic.

Its existence is independent of whether the player:

- Owns the Intro Sprint card.
- Equips the Intro Sprint card.
- Uses a particular preset.

The absence of the Intro Sprint card from the account or active preset must not be interpreted as proof that ISm is absent.

ISm must not be analyzed as though it were an effect that requires the Intro Sprint card.

B.2 Tournament Analysis

When analyzing Tournament performance, Samantha must consider:

- ISm.
- Relevant Battle Conditions.
- Modules and their effects.
- Ultimate Weapons.
- Cards.
- Actual account configuration.
- Preset configuration.
- Applicable game version.
- Other relevant Tournament mechanics.

Interactions must be evaluated under the relevant Tournament conditions.

B.3 Evidence Requirements

Claims about ISm and its interactions must be classified appropriately.

Possible evidence categories include:

- Confirmed information.
- Community-tested results.
- Individual player experiments.
- Calculated results.
- Inferences.
- Hypotheses.

The evidence status must reflect the actual strength and applicability of the available information.

B.4 Integration into V1.8

The ISm requirement is incorporated into:

- G1 — Validate Account State.
- G5 — Verify Game Mechanics.
- G6 — Analyze System Interactions.
- CG-02 — Version and Evidence Updates.

These references are intended to ensure that ISm remains part of relevant Tournament analysis.

B.5 Future Changes

Any future change that removes, weakens, or materially alters the ISm requirement must be explicitly reviewed and authorized by the Project Owner.

A change must not be made merely because the Intro Sprint card is unavailable, unequipped, or absent from a particular preset.

---

Appendix C — Terminology and Authoritative Definitions

C.1 Purpose

Samantha must use project terminology consistently.

A term must not acquire an assumed technical meaning merely because it appears frequently in discussion.

C.2 Definition Requirements

Where a term is material to an analysis, identify:

- Term.
- Definition.
- Authoritative source.
- Applicable game version or context.
- Validation status.
- Known limitations.

C.3 Undefined Terms

If a term has no established authoritative definition:

1. Mark it as undefined or unvalidated.
2. Do not invent an authoritative meaning.
3. Use a provisional contextual interpretation only when necessary.
4. Identify the interpretation as provisional.
5. Request clarification if the meaning materially affects the decision.
6. Record an approved definition in the appropriate authoritative project source.

C.4 Conflicting Definitions

If two sources use the same term differently:

- Identify both definitions.
- Identify their sources.
- Identify applicable versions and contexts.
- Avoid silently merging them.
- Escalate the conflict where necessary.

C.5 SOP and Terminology Authority

This SOP requires consistent terminology and explicit definitions.

It does not replace the project's authoritative terminology repository or the appropriate source for game-specific definitions.

---

End of SOP-DA-001 V1.8 — Approved

Status: APPROVED — Project Owner approval recorded 2026-12-04


---

## Operational enforcement addendum — account economy and upgrade decisions

**Date:** 2026-12-09  
**Authority:** Project Owner instruction to correct the CF/CPH evidence and decision failures.  
**Relationship to base SOP:** This addendum operationalizes the existing Evidence Before Recommendations, G0–G12, and Five Cross-Gate Controls requirements. It does not relax or replace them.

### A. Account evidence gate

Before any account-specific economic or upgrade recommendation:

1. Identify the exact account snapshot and observation time.
2. Separate raw JSON observations, player declarations, SDK-derived values, calculated values, and strategic inferences.
3. Preserve the original value, normalized value, source path, unit, save/SDK version, and evidence status.
4. Reconcile declared and observed values. A mismatch is a conflict until a version-applicable mapping resolves it; never silently choose one.
5. Distinguish missing, null, zero, unsupported, stale, and conflicting values.
6. Derived values must show the formula and inputs. A derived CF Duration contribution does not by itself establish a Lab level unless a verified, version-applicable level mapping supports that inference.

### B. Farming economy gate

For every historical farming estimate:

- Calculate each eligible run as `CoinsEarned / RealTimeSeconds * 3600`.
- Exclude Tournament and runs with invalid duration, missing/malformed coin earnings, or unknown run type. List every exclusion and reason.
- Report sample count, observation window, median, mean, and dispersion. Use median as the primary descriptive baseline; do not select the best run.
- Group by tier only when the tier is known and comparable.
- Keep historical measured CPH separate from forecast CPH and disclose forecast assumptions.
- If raw field mapping, run classification, or real-time duration is unresolved, report CPH as UNKNOWN/INDETERMINATE; do not fill the gap with a guessed value.

### C. Independent affordability gate

For each direct coin expenditure, SDE must independently calculate:

`SpendableCoins = ObservedCoins - ReservedCoins`

`Affordable = SpendableCoins >= VerifiedUpgradeCost`

Both balance and reservation must be current, numeric, nonnegative, unit-compatible, and backed by eligible SJI evidence. Upgrade cost must be numeric, unit-compatible, level-specific, and backed by eligible GKB evidence. If any input is missing, stale, conflicting, unsupported, or unit-incompatible, affordability is INDETERMINATE.

A caller-supplied `constraintChecks.status = pass` is not proof of affordability and must never override the independent calculation. A negative spendable balance is not a valid spendable amount; it is an unresolved account-data condition.

### D. Keep economic dimensions separate

The analysis must not conflate:

- **Affordability:** whether the upgrade can be purchased now from spendable balance.
- **Farm-time equivalent:** `UpgradeCost / BaselineNetCPH`, the time needed to earn an amount equal to the cost at the observed baseline rate.
- **Economic payback:** `UpgradeCost / IncrementalCPH), valid only when a positive, evidenced incremental CPH exists.
- **Lab-slot opportunity cost:** time displaced from another research; keep it separate from coin expenditure unless a supported conversion model exists.
- **Strategic/survival benefit:** a distinct outcome that must be evidenced or explicitly marked UNKNOWN.

Farm-time equivalent is not investment payback. If incremental CPH is unknown, non-positive, or unsupported, economic payback must remain NOT CALCULATED.

### E. CF alternative comparison gate

When evaluating CF Duration, CF Range, DR, or saving/defer:

1. Compare alternatives against the same validated account snapshot, objective, farming baseline, and applicable game/source version.
2. Show each candidate's next-level cost, prerequisites, level transition, direct resource expenditure, and separate time/opportunity costs.
3. Calculate affordability independently for every candidate.
4. Assess the expected marginal effect on the stated survival objective. Do not claim a survival improvement without the required account configuration, enemy/threat, and Battle Condition evidence.
5. If a material mechanic or dependency is unresolved, preserve the alternative as UNKNOWN/INDETERMINATE rather than assigning it a favorable or unfavorable score.
6. Include Save/Defer as a real alternative; do not presume that spending immediately is superior to retaining resources.

### F. Recommendation stop conditions

No recommendation may be issued when a material input needed for feasibility or the claimed benefit is missing, stale, conflicting, unsupported, or unit-incompatible. Present the comparison, state what is unknown, request only the missing evidence that can change the decision, and abstain from a winner.

A complete decision trace must identify the account facts, GKB claims, formulas, cost records, exclusions, derived values, constraint results, alternative comparisons, uncertainty, and the reason for recommending or abstaining.


## G. TowerSDK BattleHistory and source-eligibility implementation gate — 2026-12-09

The SJI official-export adapter is pinned to TheTowerSDK 0.14.1 commit `9a95672578fa064d71ddd54fad2ce5027a310b3a`. It consumes the parsed root of the official External Tools JSON export; it is not a private-save decoder.

1. Read only live BattleHistory entries. For serialized list objects, require a valid `_size` and ignore backing-array capacity beyond it. Missing or invalid `_size` is INDETERMINATE.
2. Use the SDK field aliases exactly: `coinsEarned` / `coinsEarnedThisRound`; `realTime` / `realTimeThisRound` / `gameplayTimeThisRound`.
3. Classify a run as Tournament only when `isTournament === true`, Farming only when `isTournament === false`; otherwise UNKNOWN and exclude it from farming CPH.
4. Do not assume `reservedCoins = 0`. The pinned SDK player-data catalog exposes `coins` but no `reservedCoins`; obtain a separate verified reservation observation or keep affordability INDETERMINATE.
5. Preserve `versionNumber` as the save's internal version field. Do not treat it as a semantic game-version string without a version crosswalk.
6. The SDK's built-in CPH (mean of three best runs) is a peak comparator only. Sustained farming baseline must be reconstructed from eligible classified runs and report median, mean, dispersion, sample count, exclusions, and tier.
7. The CF Lab costs/time currently recorded from TheTowerSDK and Tower Hub remain source-divergent and/or externally unverified. They must not be promoted to eligible SDE cost evidence until GKB resolves the applicable source/game version or independently validates the values.
8. If candidate cost evidence is ineligible, do not estimate affordability from the displayed value. Return invalid/indeterminate and preserve Save/Defer as an alternative. If survival effect or dependency evidence is missing, keep that benefit UNKNOWN.

The adapter regression passing does not mean a live account was parsed. The complete SJI → GKB/REL → SDE → SOP trace remains an acceptance requirement.
