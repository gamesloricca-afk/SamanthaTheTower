# Claim — CLM-D16-GRE-003

- Claim ID: `CLM-D16-GRE-003`
- Domain: `16 — Economy and Progression`
- Subject: `economy.currencyCategoryEnum`
- Claim type: OBJECTIVE
- Verification status: EXTERNAL-UNVERIFIED
- Game version/build: UNKNOWN
- Source ID: `SRC-GRE-METADATA-V39`
- Source ref: `GRE/2/16_economy_progression.json`; `GRE/2/16_economy_progression.md`; `GRE/AUDIT/33_domain_16_economy_progression_complete_structural_audit.md`
- Source version/ref: `Assembly-CSharp.dll metadata v39; TestAccount commit d1918c66c4a2d88656800515ef648124816680ec`
- Access date: `2026-12-02`

## Claim content

The GRE export declares `CurrencyCategory` (#225) with 74 fields: one enum backing field and 73 named category candidates with decoded candidate values 0–72.

The companion index records these names and candidate values: Iap=0, Tournament=1, FreeMilestone=2, PremiumMilestone=3, Mail=4, WebstorePurchase=5, AdGemClaimFree=6, AdClaimWatched=7, StoreClaimFree=8, StoreClaimAdWatched=9, CompletedRun=10, BobClaimFree=11, EventShop=12, GuildShop=13, OfferWall=14, DailyMission=15, GuildChest=16, WorkshopRespec=17, WorkshopEnhanceRespec=18, IntroBonus=19, EventMission=20, EventBoost=21, ModuleShatter=22, SupportGift=23, ModuleUnmerge=24, BossDrop=25, EliteDrop=26, FleetsDrop=27, Fetch=28, LabUpgrade=29, Refund=30, AccountLink=31, WebstoreFreeGift=32, FreeGift=33, CalendarEventReward=34, AdClaimWatchedFallback=35, StoreClaimAdWatchedFallback=36, WorkshopUpgrade=37, WorkshopUnlock=38, BuyCardx1=39, BuyCardx10=40, BuyFeaturedModulex1=41, BuyFeaturedModulex10=42, BuyStandardModulex1=43, BuyStandardModulex10=44, LabRush=45, ModuleUpgrade=46, BuyUltimateWeapon=47, UltimateWeaponUpgrade=48, WorkshopEnhanceUpgrade=49, WorkshopEnhanceUnlock=50, LabSlotUnlock=51, CardSlotUnlock=52, ModuleSlotUnlock=53, GuardianSlotUnlock=54, UltimateWeaponPlusUpgrade=55, DailyMissionReroll=56, CardMastery=57, ModuleReroll=58, Guardian=59, ChipUpgrade=60, LabBoost=61, BotPreset=62, TowerBuddy=63, Vault=64, Synchronicity=65, GuardianPreset=66, EventRelic=67, PresetSwap=68, GuildSeasonReset=69, DevGrant=70, SaveLoaded=71, NoLog=72.

## Evidence

- The `CurrencyCategory` (#225) type record has 74 fields.
- The companion index lists 73 named categories, from `Iap=0` through `NoLog=72`.
- JSON blob SHA: `d8aec98a2202730a667668940c1e7f090c016466`.

## Limitations

- Numeric assignments are marked `DECODED_CANDIDATE`; this preserves the decoded source representation and does not establish actual runtime attribution for every currency event.
- Category identifiers are not currency types. They describe a separate declaration and must not be merged with `CurrencyType`.
- Metadata format v39 is not a verified game release/build.
