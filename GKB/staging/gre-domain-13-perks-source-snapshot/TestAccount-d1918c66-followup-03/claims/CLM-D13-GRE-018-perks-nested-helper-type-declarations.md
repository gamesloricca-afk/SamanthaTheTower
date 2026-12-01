# Claim — GRE Perks nested compiler-generated helper type declarations

- Claim ID: `CLM-D13-GRE-018`
- Domain: `13 Perks`
- Subject: GRE Perks nested compiler-generated helper type declarations
- Claim type: `OBJECTIVE`
- Verification status: `VERIFIED (source-scoped metadata declarations only)`
- Game version/build: UNKNOWN
- Source ID(s): `SRC-GRE-METADATA-V39`
- Source version/ref: `TestAccount` at `d1918c66c4a2d88656800515ef648124816680ec`; Assembly-CSharp.dll metadata v39 (metadata format, not a game release version)
- Publication/update date: UNKNOWN
- Access date: 2026-12-01
- Related records: `CLM-D13-GRE-002`, `CLM-D13-GRE-010`

## Claim content

The GRE export declares two nested helper types whose `declaring_type_ref` resolves to Perks: `<>c` (#776) and `<>c__DisplayClass97_0` (#777). Their declaration details are:

### <>c (#776)
- Declaring type: `Perks`
- Fields (4): `<>9` (field #8276, type ref unresolved #34106), `<>9__97_2` (field #8277, type ref unresolved #5959), `<>9__111_0` (field #8278, type ref unresolved #5959), `<>9__112_0` (field #8279, type ref unresolved #5959)
- Methods (5):
  - `#6860 .cctor():System.Void`
  - `#6861 .ctor():System.Void`
  - `#6862 <ChoicesPanelUpdate>b__97_2(x:System.Int32):System.Boolean`
  - `#6863 <AutoPickOrderUp>b__111_0(x:System.Int32):System.Boolean`
  - `#6864 <AutoPickOrderDown>b__112_0(x:System.Int32):System.Boolean`

### <>c__DisplayClass97_0 (#777)
- Declaring type: `Perks`
- Fields (2): `listIndex` (field #8280, type ref unresolved #21737), `<>4__this` (field #8281, type ref unresolved #24422)
- Methods (3):
  - `#6865 .ctor():System.Void`
  - `#6866 <ChoicesPanelUpdate>b__0():System.Void`
  - `#6867 <ChoicesPanelUpdate>b__1():System.Void`

## Evidence

- `GRE/2/13_perks.json`, type records #776 and #777, `declaring_type_ref`, `fields`, and `methods` arrays.
- GRE source blob SHA: `0dfbc592dec429c7ef46371d9c9a5e451a4fe5bc`; inspected `TestAccount` commit `d1918c66c4a2d88656800515ef648124816680ec`.

## Limitations

- GRE provides metadata declarations, not method bodies or IL.
- Member names and signatures do not establish implementation, call order, side effects, formulas, caps, or live-game behavior.
- Metadata format v39 is not a game release/build version.
- Compiler-generated method names indicate metadata labels only; they do not prove the semantics of the associated lambdas or callbacks.
- No behavior is inferred from the compiler-generated helper type names.
