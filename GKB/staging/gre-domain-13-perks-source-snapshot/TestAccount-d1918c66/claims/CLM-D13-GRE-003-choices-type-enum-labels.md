# Claim — GRE ChoicesType enum member labels

- Claim ID: `CLM-D13-GRE-003`
- Domain: `Perks`
- Subject: GRE ChoicesType #775 enum member labels
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED (member labels only)`
- Game version/build: `UNKNOWN`
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount` at `d1918c66c4a2d88656800515ef648124816680ec`; Assembly-CSharp.dll metadata v39
- Publication/update date: `UNKNOWN`
- Access date: `2026-12-01`

## Claim content

The GRE export declares ChoicesType (#775) with the member labels `FirstPerk`, `TradeOff`, `BanPerks`, and `AutoPick`.

## Evidence

GRE/AUDIT/30_domain_13_perks_complete_structural_audit.md section 5 lists the four ChoicesType member labels and records the corresponding decoded numeric candidates separately.

## Limitations

- This claim asserts the presence of member labels only.
- The decoded numeric assignments 0, 1, 2, and 3 remain DECODED_CANDIDATE and are not asserted.
- Enum labels do not establish UI order, selection behavior, or released-game availability.
- Metadata format v39 is not a game release/build version.
