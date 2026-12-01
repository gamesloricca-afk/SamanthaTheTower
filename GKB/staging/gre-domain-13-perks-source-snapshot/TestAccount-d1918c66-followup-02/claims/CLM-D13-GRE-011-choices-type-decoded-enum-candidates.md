# Claim — GRE ChoicesType decoded enum candidates

- Claim ID: `CLM-D13-GRE-011`
- Domain: `Perks`
- Subject: GRE ChoicesType #775 decoded numeric enum candidates
- Claim type: `OBJECTIVE`
- Verification status: `HYPOTHESIS (decoded metadata candidates only)`
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount` at `d1918c66c4a2d88656800515ef648124816680ec`; Assembly-CSharp.dll metadata v39
- Publication/update date: `UNKNOWN`
- Access date: `2026-12-01`

## Claim content

The GRE export records the following decoded numeric candidates for ChoicesType (#775): `FirstPerk=0` (raw bytes `00`), `TradeOff=1` (raw bytes `02`), `BanPerks=2` (raw bytes `04`), and `AutoPick=3` (raw bytes `06`). Each field record labels its value `DECODED_CANDIDATE` and uses the candidate compressed signed int32 decoder.

## Evidence

- `GRE/2/13_perks.json`, type record #775, fields array and each field's `default` metadata.
- `GRE/AUDIT/30_domain_13_perks_complete_structural_audit.md`, section “ChoicesType and decoded enum candidates”.

## Limitations

- The numeric values remain decoded candidates, not independently confirmed runtime enum values.
- The source export does not establish UI ordering, selection behavior, or released-game availability from these values.
- The decoder labels and raw bytes are preserved as reported by GRE; no native binary re-decoding was performed in this ingestion.
- Metadata format v39 is not a game release/build version.
