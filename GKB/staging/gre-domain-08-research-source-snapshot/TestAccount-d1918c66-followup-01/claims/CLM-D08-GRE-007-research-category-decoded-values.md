# Claim — ResearchCategory decoded enum value candidates

- Claim ID: `CLM-D08-GRE-007`
- Domain: 08 — Research
- Subject: ResearchCategory decoded enum value candidates
- Claim type: `OBJECTIVE`
- Verification status: `HYPOTHESIS`
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39-D08`
- Source version/ref: `TestAccount`; GRE metadata format v39
- Publication/update date: UNKNOWN
- Access date: 2026-12-01

## Claim content

The GRE metadata records decoded numeric candidates for the `ResearchCategory` type (index 527): `Main=0`, `Attack=1`, `Defense=2`, `Utility=3`, `Ultimate=4`, `Cards=5`, `Perks=6`, `Bots=7`, `Enemies=8`, `Modules=9`, and `Favorites=10`.

## Evidence

- Exact source: `GRE/1/08_research.json`, type `ResearchCategory` (#527), fields #4737–#4747, tokens `0x04001282`–`0x0400128c`; JSON blob SHA `945812fbf0e41de7239e1800cd5bef5c765c7c56`.
- Each of the eleven fields has a decoded default value and `DECODED_CANDIDATE` status in the export.
- Structural audit: `GRE/AUDIT/38_domain_08_research_complete_structural_audit.md`, `Decoded constant inventory`.

## Limitations

- The eleven numeric assignments are decoded candidates, not verified runtime enum values.
- The named labels are directly declared; this claim does not establish the current research catalogue or map individual research entries to categories.
- The SDK's category count of 11 is supporting context only and does not independently verify the numeric mapping.
- GRE metadata format v39 is not a verified game release/build.

## Related records

- Related claim IDs: `CLM-D08-GRE-001`
- Conflict ID(s): none.
- Relationship(s): none asserted.
