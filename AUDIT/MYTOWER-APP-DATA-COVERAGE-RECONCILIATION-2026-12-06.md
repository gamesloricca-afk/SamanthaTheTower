# MyTower.App — Audit Temuan, Rekonsiliasi Sumber, dan Backlog Tindak Lanjut

- **Task ID:** AUDIT-MYTOWER-DATA-COVERAGE-RECONCILIATION-2026-12-06
- **Tanggal audit:** 2026-12-06
- **Repository:** `gamesloricca-afk/SamanthaTheTower`
- **Branch laporan:** `AUDIT`
- **Target yang diperiksa:** `TestAccount/MyTower.App`
- **Sumber pembanding:** Tower Hub dan TmRxJD/TheTowerSDK
- **Mode:** Read-only audit; laporan ini tidak mengubah implementasi, data kanonis, prompt, atau file di branch selain penambahan laporan ini.
- **Status:** Temuan dan pekerjaan lanjutan terdaftar; sebagian verifikasi numerik dan runtime masih tertunda.

## 1. Ringkasan eksekutif

Direktori `MyTower.App` berisi 19 dokumen Markdown yang mendokumentasikan data, mekanika, kalkulator, dan fitur MyTower.app. Dokumentasi tersebut sudah memiliki fondasi yang berguna: pemisahan domain, URL sumber, tanggal inspeksi, catatan keterbatasan, dan pembedaan antara observasi interface dengan klaim mekanika.

Akan tetapi, dokumentasi tersebut **belum merupakan dataset lengkap dan belum membuktikan adanya integrasi aplikasi yang dapat dijalankan**. Banyak domain baru berisi sampel, sebagian tabel level belum diekstrak, dan beberapa formula atau metrik hanya diketahui dari output interface tanpa diketahui rumus internalnya.

Pemeriksaan silang menemukan bahwa Tower Hub dan TheTowerSDK tidak selalu merepresentasikan versi atau cakupan data yang sama. Keduanya harus diperlakukan sebagai sumber pembanding yang memiliki provenance masing-masing, bukan digabungkan menjadi satu kebenaran tanpa rekonsiliasi.

### Kesimpulan utama

1. Pertahankan dokumentasi MyTower yang sudah ada; jangan mulai ulang dari nol.
2. Lengkapi katalog dan tabel level secara sistematis, terutama Workshop, Enhancement, Labs, Vault, Bots, Cards, Modules, dan Relics.
3. Tetapkan versi game, tanggal pengambilan, sumber, unit, cakupan, serta confidence untuk setiap dataset.
4. Jangan mengisi data MyTower yang belum diamati dengan angka Tower Hub atau SDK tanpa label sumber eksternal.
5. Jangan menganggap pembacaan dokumentasi atau source code sebagai bukti runtime integration maupun formula telah diuji.
6. Prioritaskan rekonsiliasi versi dan biaya sebelum Samantha menggunakan data untuk keputusan investasi resource.

## 2. Ruang lingkup dan batas bukti

### 2.1 Repository dan dokumen

Target adalah branch `TestAccount`, direktori `MyTower.App`. Inventaris dokumentasi yang diperiksa:

| Kelompok | Dokumen |
|---|---|
| Data dan referensi | Data, Inventory, Profile |
| Workshop dan ekonomi | Workshop, Vault, Bots |
| Research | Labs, LabIndex |
| Combat | Cards, Modules, Relics, UltimateWeapons |
| Strategi | Paths, Farm |
| Fitur aplikasi | Tools, Help |
| Integrasi sumber | TheTowerSDK, TowerHub |
| Dokumentasi utama | README |

### 2.2 Batas audit

- Pemeriksaan dokumen membuktikan apa yang tertulis dan dicatat di dokumentasi; bukan otomatis membuktikan kondisi live MyTower saat ini.
- Snapshot tabel harus selalu dikaitkan dengan URL, tanggal, versi, pilihan mode, dan input yang memengaruhi output.
- Data pemain atau snapshot akun bersifat spesifik akun; jangan memindahkannya menjadi fakta universal.
- Kalkulator yang memberikan estimasi tidak membuktikan formula game internal.
- Angka eksternal Tower Hub/SDK tidak boleh diberi label sebagai data yang diambil langsung dari MyTower.
- Laporan ini bukan bukti bahwa seluruh formula, biaya, atau integrasi telah diuji.

## 3. Temuan arsitektur dan dokumentasi

### FIND-MTA-001 — Nama direktori berpotensi disalahartikan sebagai aplikasi executable

**Severity:** P1 — kejelasan arsitektur  
**Status:** OPEN

Direktori bernama `MyTower.App` berisi dokumentasi Markdown dan catatan observasi. Pemeriksaan ini tidak menemukan bukti bahwa direktori tersebut sendiri merupakan aplikasi executable, implementasi API, parser, kalkulator, atau test suite.

**Dampak:** Pembaca dapat menyimpulkan bahwa integrasi MyTower sudah berjalan padahal bukti yang tersedia baru dokumentasi dan referensi.

**Tindak lanjut:**
- Jelaskan dalam README apakah direktori adalah reference dossier, dokumentasi hasil inspeksi, atau implementasi.
- Pisahkan status dokumentasi, data extraction, formula verification, executable integration, dan operational application.
- Klaim integrasi hanya boleh dinaikkan setelah ada bukti kode dan pengujian yang dapat direproduksi.

### FIND-MTA-002 — Provenance relatif baik, tetapi metadata dataset belum seragam

**Severity:** P1  
**Status:** OPEN

Banyak dokumen sudah mencatat URL dan tanggal inspeksi serta menyatakan keterbatasan. Namun metadata belum dijamin seragam untuk setiap tabel dan record.

**Tindak lanjut:**
Setiap dataset/tabel perlu mencatat setidaknya:
- source name dan exact URL;
- source type: MyTower direct, Tower Hub, SDK, community announcement, atau derived;
- game/version snapshot jika diketahui;
- SDK package version dan commit jika relevan;
- inspection/retrieval date;
- page/route, tab, mode, selected options, dan input state;
- field, unit, level range, cap, cost, cumulative cost;
- extraction completeness;
- verification status dan confidence;
- known caveats, conflicts, dan supersession.

### FIND-MTA-003 — Observasi interface dan fakta mekanika belum boleh disatukan

**Severity:** P0 — integritas pengetahuan  
**Status:** OPEN

Beberapa halaman menunjukkan angka atau estimasi tanpa memaparkan formula internal. Contoh: Bot Estimated Coverage, Lab Damage Path, Lab EHP Path, perk simulation, dan Advanced Enemy Stats.

**Tindak lanjut:**
- Tandai hasil interface sebagai observed output.
- Tandai formula sebagai verified, inferred, approximate, atau unknown.
- Simpan input dan konfigurasi yang menghasilkan output.
- Jangan menyebut formula sebagai mekanika game terverifikasi tanpa pembuktian independen.
- Pertahankan label not ranked/no modeled effect secara literal; jangan menyimpulkannya sebagai tidak berguna di semua konteks.

## 4. Temuan cakupan per domain

| Domain | Bukti/cakupan yang tercatat | Gap utama | Prioritas |
|---|---|---|---|
| Workshop dasar | Beberapa tabel upgrade dan sampel level | Belum seluruh 48 rute, seluruh level, nilai, biaya, cap dan total cost | P0 |
| Workshop Enhancements | Sebagian sampel enhancement; katalog eksternal 18 item | Belum seluruh 18 enhancement dan seluruh level/biaya | P0 |
| Labs | Banyak halaman/tabel individual; Labs.md mencatat 18 tabel halaman langsung dan 134 baris level pada snapshot yang dirangkum | Katalog dan level coverage belum lengkap; perlu rekonsiliasi jumlah lab antar sumber | P0 |
| Vault | Empat node MyTower diperiksa langsung | Katalog MyTower node, prerequisite, seluruh level dan biaya belum lengkap | P0 |
| Bots | Golden Bot dan Thunder Bot Standard memiliki detail lebih baik | Flame, Amplify, Bot Bot dan semua Plus numeric tables belum diekstrak lengkap | P1 |
| Cards | Beberapa kartu diperiksa, termasuk progression dan Mastery sampel | Katalog seluruh kartu, star values, rarity, mastery costs/levels belum lengkap | P1 |
| Modules | Nama dan beberapa interaksi dari Help/path terdokumentasi | Katalog, rarity, merge/level, shard cost, substat dan scaling belum lengkap | P1 |
| Relics | Kelompok stat dan interaksi UW tertentu dicatat | Katalog, sumber, unlock, total bonus dan stacking belum lengkap | P1 |
| Ultimate Weapons | Dokumentasi mekanika dan interaksi cukup luas | Setiap formula/interaksi perlu validasi versi dan sumber | P1 |
| Data | Elite Spawn, Battle Conditions, sampel Workshop/Labs | Tidak seluruh tab, tier, threshold, dan tabel diekstrak | P1 |
| Paths | Input, asumsi, dan keterbatasan beberapa kalkulator dicatat | Greedy path tidak menjamin optimum global; formula dan sensitivitas perlu diuji | P1 |
| Tools | Input/output beberapa kalkulator diinventarisasi | Belum seluruh schema, formula, edge case, dan test evidence | P1 |
| Farm | Interface tracker dan beberapa metrik komunitas dicatat | Schema run, agregasi, archive, live pin, share payload belum diverifikasi penuh | P2 |
| Profile | Public profile dan sync dicatat | Field publik, visibility, normalization, comparison schema belum lengkap | P2 |
| Inventory | Domain tersedia dalam dokumentasi | Perlu pemeriksaan kelengkapan field dan pemetaan save | P1 |
| Help | Sejumlah interaksi UW/card/module dicatat | Perlu pemetaan klaim ke sumber dan batas konteks | P1 |

### FIND-MTA-004 — Workshop dan Enhancement belum siap menjadi sumber biaya lengkap

**Severity:** P0  
**Status:** OPEN

Catatan sebelumnya mengidentifikasi cakupan Workshop dasar 15/48 rute dan Enhancement 5/18 rute. Ini adalah baseline historis audit; angka tersebut harus diverifikasi ulang terhadap branch/commit dan inventory rute terkini sebelum dianggap sebagai status mutakhir.

Tower Hub mencatat 18 enhancements, enam per kategori Attack, Defense, Utility. Snapshot yang diperiksa menyebut level maksimum standar 600, dengan beberapa pengecualian/cap stat yang perlu dipertahankan per item. Total biaya semua enhancement dilaporkan sekitar 12.37S coins sebelum diskon; angka ini harus diperlakukan sebagai snapshot Tower Hub, bukan angka MyTower yang telah direkonsiliasi.

**Tindak lanjut:**
1. Inventarisasi seluruh 48 upgrade Workshop dan 18 Enhancement.
2. Ambil tabel dari level 0 sampai cap untuk setiap item.
3. Rekam base value, next-level cost, cumulative cost, discount inputs, dan final displayed cost secara terpisah.
4. Rekonsiliasi biaya tanpa diskon dan biaya setelah diskon.
5. Validasi beberapa titik level (awal, tengah, akhir) dan total dengan sumber independen.
6. Buat automated consistency checks untuk monotonicity, cumulative sum, cap, unit, dan missing level.
7. Jangan mengisi level hilang dengan interpolasi atau formula hasil tebakan.

### FIND-MTA-005 — Labs belum memiliki coverage lengkap yang dapat dijadikan katalog final

**Severity:** P0  
**Status:** OPEN

Snapshot MyTower yang tercatat di Labs.md menyebut 18 tabel halaman langsung dan 134 baris level yang diekstrak. Angka tersebut adalah hitungan ekstraksi pada catatan tersebut, bukan total cakupan Labs.

Tower Hub wiki melaporkan 230 lab dan 6.037 total levels; Lab Calculator disebut menampilkan 217 lab. Perbedaan ini belum terbukti sebagai konflik data karena cakupan/definisi halaman dapat berbeda.

**Tindak lanjut:**
- Buat inventory route/ID lab dan definisikan apa yang dihitung sebagai satu lab.
- Rekonsiliasi perbedaan 230 vs 217 dengan daftar item, bukan hanya angka agregat.
- Ambil nilai, biaya coins, waktu, cumulative time, gems, max level, lab speed, relic bonus, discount, gold boxes, dan speedup state.
- Bedakan waktu dasar dari waktu setelah speedup/bonus.
- Simpan unit dan konfigurasi input.
- Uji cumulative cost/time dari penjumlahan level.
- Tandai lab yang belum dapat diakses sebagai blocked/unavailable, bukan diasumsikan tidak ada.

### FIND-MTA-006 — Vault MyTower direct capture masih sangat parsial

**Severity:** P0  
**Status:** OPEN

MyTower Vault.md mencatat empat node yang diperiksa langsung: Life Saving Ordering, Damage Cap Slider, Workshop Orb Adjuster, Guardian Respec Discount. Ini belum cukup untuk merekonstruksi keseluruhan Vault.

Tower Hub v29.0.1 melaporkan tiga tree:
- Power: 47 nodes / 223 levels
- Harmony: 33 nodes / 65 levels
- Enemy: 36 nodes / 1,080 levels
- Total: 116 nodes / 1,368 levels
- Total biaya yang dilaporkan: 72,987 Keys, termasuk group unlock.

**Tindak lanjut:**
- Inventarisasi semua node, group, tree, prerequisites, level cap, per-level cost, unlock cost, dan effect.
- Ambil MyTower direct evidence jika route tersedia.
- Join dengan SDK memakai stable node ID jika ada; jangan mengandalkan display order.
- Simpan visual/tree order terpisah dari serialization/traversal order.
- Rekonsiliasi total 72,987 Keys dari komponen individual.
- Validasi group unlock cost dan node-level cost terpisah.
- Tandai seluruh data Tower Hub sebagai external snapshot sampai direct MyTower validation tersedia.

### FIND-MTA-007 — Bot Standard dan Plus belum lengkap

**Severity:** P1  
**Status:** OPEN

Bots.md mencatat tabel Standard Golden Bot dan Thunder Bot, termasuk track dan total medals yang ditampilkan. Golden Bot Standard: total 56,100 medals; Thunder Bot Standard: 30,600 medals. Ini adalah angka tabel MyTower yang didokumentasikan, bukan total seluruh bot.

Masih belum diekstrak penuh:
- Flame Bot Standard/Plus;
- Amplify Bot Standard/Plus;
- Bot Bot Standard/Plus;
- Golden Bot Plus;
- Thunder Bot Plus;
- semua level/cost/total untuk track terkait;
- algoritma dan konteks Estimated Coverage.

**Tindak lanjut:** ekstrak per bot/per track/per mode; jangan menganggap Plus memiliki cap, progression, atau cost curve sama dengan Standard. Catat medal costs terpisah dari gems, stones, coins, dan keys.

### FIND-MTA-008 — Cards belum menjadi katalog lengkap

**Severity:** P1  
**Status:** OPEN

Cards.md mencatat beberapa halaman contoh seperti Critical Chance, Intro Sprint, Berserker, Health Regen, Land Mine Stun, dan Wave Accelerator. Sampel ini menunjukkan bahwa progression copies/gems dapat sama pada sebagian kartu, tetapi efek, nilai bintang, rarity, dan Mastery tetap card-specific.

**Tindak lanjut:**
- Dapatkan seluruh daftar kartu dan route.
- Catat rarity, effect, star values 1–7, copies, cumulative gems, mastery name/cost/levels 0–9.
- Catat versi dan sumber setiap interaksi kartu dengan UW/module.
- Jangan menyimpulkan nilai atau mastery dari rarity atau kartu lain.
- Pertahankan known-bug note sebagai status yang perlu dicek ulang, bukan klaim bug masih aktif.

### FIND-MTA-009 — Modules belum memiliki katalog dan tabel substat lengkap

**Severity:** P1  
**Status:** OPEN

Modules.md mendokumentasikan sejumlah nama dan interaksi dari MyTower Help/path seperti Dimension Core, Tactical Barrage, Harmony Conductor, Om Chip, Galaxy Compressor, Multiverse Nexus, Space Displacer, Magnetic Hook, dan Pulsar Harvester. Daftar ini bukan katalog lengkap.

**Tindak lanjut:**
- Ekstrak seluruh module families dan named modules.
- Catat rarity, unique effect, merge/level rules, shard costs, main effect, substats, caps, efficiency, dan scaling.
- Pisahkan module main effect dari substat dan rarity behavior.
- Catat kondisi trigger, target, cooldown, exclusions, dan stacking.
- Validasi interaksi UW dari Help dengan data module detail yang sesuai.
- Jangan generalisasi satu module ke module lain.

### FIND-MTA-010 — Relics mempunyai konflik agregat internal SDK

**Severity:** P0 — risiko salah hitung  
**Status:** OPEN

Relics.md mencatat konflik Lab Speed total dalam sumber SDK yang dipatok:
- 71% disebut pada komentar sumber lama;
- 79% tercantum sebagai literal aggregate total;
- 92% diperoleh dengan menjumlahkan template relic individual.

SDK sendiri memperingatkan agar nilai tersebut tidak direkonsiliasi dengan memilih salah satu secara otomatis. Tower Hub relic snapshot yang lebih baru juga belum tentu sebanding dengan SDK lama.

**Tindak lanjut:**
- Lacak provenance setiap angka ke source file/commit dan game version.
- Pisahkan total publik yang ditranskripsi dari penjumlahan template.
- Validasi setiap relic individual dan aturan stacking.
- Jangan gunakan 71%, 79%, atau 92% sebagai nilai universal yang benar sebelum rekonsiliasi.
- Bedakan total maksimum katalog dari total relic yang dimiliki akun.
- Uji fungsi perhitungan relic milik pemain secara terpisah dari aggregate catalogue maximum.

### FIND-MTA-011 — Farm Tracker belum memiliki schema dan formula agregasi yang tervalidasi

**Severity:** P2  
**Status:** OPEN

Farm.md mengidentifikasi import save, manual Battle Report, run list, tier/type filter, archive, live-run pin, dan community-reported metrics seperti module shards/hour, reroll shards/hour, tags, serta run sharing. Sebagian fitur tambahan bersumber dari pengumuman komunitas, bukan inspeksi schema live.

**Tindak lanjut:**
- Dokumentasikan schema run record, field, unit, timestamp, tier, wave, run type, import/manual origin.
- Validasi formula CPH, cells/hour, shards/hour, dan aggregation windows.
- Periksa archive, pin live run, tag filtering, dan share payload.
- Bedakan run observation milik pemain dari universal game mechanic.
- Jangan masukkan data akun/run pribadi ke GKB sebagai fakta universal.

### FIND-MTA-012 — Profile dan profile comparison belum memiliki schema lengkap

**Severity:** P2  
**Status:** OPEN

Dokumentasi mencatat public profile, save sync, dan community-reported profile compare. Field yang dibandingkan, normalization, visibility, dan aksesibilitas tiap field belum diverifikasi.

**Tindak lanjut:** dokumentasikan field publik, izin/visibility, normalization, build comparison rules, account progression context, dan privacy boundary. Build pemain lain adalah contoh akun, bukan bukti strategi optimal.

### FIND-MTA-013 — Data route coverage masih parsial

**Severity:** P1  
**Status:** OPEN

Data.md memiliki snapshot Elite Spawns, Battle Conditions pada tab tertentu, dan sampel tabel Workshop/Labs. Tabel yang ditranskripsi belum mencakup seluruh tab, tier, threshold, atau seluruh level.

**Tindak lanjut:**
- Buat route matrix untuk semua halaman Data.
- Untuk Elite Spawns, simpan seluruh threshold row, single/double spawn, tier, cell range, dan unit.
- Untuk Battle Conditions, inventarisasi seluruh tab dan mode; jangan menganggap satu tab sebagai keseluruhan data.
- Rekonsiliasi tabel dengan versi game dan catat perubahan versi.
- Lakukan validasi silang terhadap sample points dan boundary values.

### FIND-MTA-014 — Path/cost optimization tidak menjamin optimum global

**Severity:** P1  
**Status:** OPEN

Paths.md menyebut pendekatan greedy pada beberapa kalkulasi. Greedy dapat menghasilkan pilihan lokal yang masuk akal, tetapi tidak menjamin kombinasi terbaik untuk seluruh budget dan dependency graph.

**Dampak:** rekomendasi upgrade dapat berbeda dari optimum global, khususnya ketika upgrade memiliki prerequisite, discount, unlock, resource constraints, dan efek lintas domain.

**Tindak lanjut:**
- Dokumentasikan objective function, constraints, assumptions, dan stopping rule.
- Bandingkan greedy dengan exhaustive search/DP/branch-and-bound pada fixture kecil yang dapat dihitung tepat.
- Uji dependency/prerequisite, diskon, caps, multi-resource costs, dan diminishing returns.
- Laporkan optimality gap atau label heuristic jika optimum tidak dibuktikan.
- Jangan menyebut greedy output sebagai globally optimal.

### FIND-MTA-015 — Tools belum memiliki bukti schema/formula/test coverage lengkap

**Severity:** P1  
**Status:** OPEN

Tools.md mencatat input/output sejumlah kalkulator, tetapi inventory tersebut belum membuktikan semua input, unit, formula, edge case, dan expected outputs telah diketahui.

**Tindak lanjut:**
- Inventarisasi semua kalkulator dan route.
- Rekam schema input/output, defaults, bounds, units, dependencies, and error states.
- Buat golden test cases dari nilai yang dapat direproduksi.
- Uji missing/null/out-of-range/contradictory inputs.
- Pisahkan UI display dari calculation engine.
- Catat exact version dan output snapshot untuk setiap test.

## 5. Pemeriksaan silang Tower Hub dan TheTowerSDK

### 5.1 Tower Hub — snapshot referensi eksternal

Sumber: https://www.tower-hub.com/

Catatan audit menggunakan snapshot Tower Hub yang dirujuk pada dokumen MyTower:
- Enhancement: v29.0.5.
- Vault: v29.0.1.
- Relics: halaman v29.2.1.
- Labs: wiki dan Lab Calculator dengan hitungan katalog yang berbeda.

Angka-angka tersebut harus disimpan dengan version scope masing-masing. Jangan menganggap semua halaman berasal dari satu snapshot yang identik.

### 5.2 Labs count mismatch

| Sumber | Angka yang tercatat |
|---|---:|
| Tower Hub wiki | 230 labs |
| Tower Hub Lab Calculator | 217 labs |
| MyTower capture dalam Labs.md | 18 halaman/tabel langsung; 134 baris level tercatat |

**Status:** perbedaan cakupan belum direkonsiliasi.  
**Tugas:** buat daftar item berdasarkan ID/nama dan klasifikasi definisi lab; jangan menyelesaikan mismatch hanya dengan memilih salah satu angka.

### 5.3 Vault structural mismatch — SDK 0.14.1 vs Tower Hub v29

| Sumber | Tree | Nodes | Represented levels/slots | Cost total |
|---|---|---:|---:|---:|
| SDK 0.14.1 | Power | 46 | 112 | 4,560 Keys |
| SDK 0.14.1 | Harmony | 48 | 48 | 745 Keys |
| SDK 0.14.1 | Enemy | Tidak ada | Tidak ada | Tidak ada |
| SDK 0.14.1 | Total represented | 94 | 160 | 5,305 Keys |
| Tower Hub v29.0.1 | Power | 47 | 223 | Included |
| Tower Hub v29.0.1 | Harmony | 33 | 65 | Included |
| Tower Hub v29.0.1 | Enemy | 36 | 1,080 | Included |
| Tower Hub v29.0.1 | Total | 116 | 1,368 | 72,987 Keys |

SDK figures above are sums of literal costs in the pinned node arrays; they are not current in-game totals. The sources are not independent confirmation of the same Vault version.

**Tindak lanjut:**
1. Pin exact SDK commit/package version in every comparison.
2. Identify node IDs shared between SDK and Tower Hub.
3. Identify renamed, removed, added, or restructured nodes.
4. Reconcile group unlocks and per-level cost arrays independently.
5. Do not backfill Enemy tree from SDK 0.14.1.
6. Keep MyTower direct captures separate from both external sources.

### 5.4 Relics aggregate mismatch in SDK

Retain the 71% / 79% / 92% conflict as an explicit unresolved source discrepancy. No value is approved as canonical by this audit.

### 5.5 SDK identity and version pin

The documented SDK reference is:
- Repository: https://github.com/TmRxJD/TheTowerSDK
- Branch: `main`
- Package version recorded in Samantha notes: `0.14.1`
- Pinned commit: `9a95672578fa064d71ddd54fad2ce5027a310b3a`
- Language: TypeScript
- Minimum Node.js recorded: 20
- Zod major version recorded: 4
- License recorded: MIT

The SDK README's installation snippet was noted to still reference 0.13.0 while package manifest reports 0.14.1. Treat this as a documentation/version-alignment discrepancy and verify again against the pinned commit before updating any dependency.

SDK provides structured game data, player save reading, mechanics, enemy scaling/spawn data, paths, calculator registry, and knowledge/provenance facilities. Its source may also explicitly label some tables/formulas as estimates, approximations, or unverified. Preserve those labels.

## 6. Prioritized implementation backlog

Priority meanings: P0 = correctness/prerequisite blocker; P1 = core domain completeness/verification; P2 = secondary feature/schema completeness. These priorities are recommendations, not implementation authorization.

| ID | Work item | Priority | Dependencies | Acceptance evidence |
|---|---|---|---|---|
| MTA-WORK-001 | Recheck baseline route inventory for 48 Workshop upgrades | P0 | Current MyTower route list | Route matrix with status for all 48 |
| MTA-WORK-002 | Extract all Workshop level values/costs/cumulative totals | P0 | MTA-WORK-001 | Complete per-level tables + independent sum checks |
| MTA-ENH-001 | Extract all 18 Enhancement tables and levels | P0 | Current version and routes | 18/18 catalogue, full level/cost tables |
| MTA-ENH-002 | Reconcile base and discounted costs | P0 | MTA-ENH-001, discount inputs | Reproducible calculations and test vectors |
| MTA-LAB-001 | Reconcile 230 vs 217 lab inventory | P0 | Tower Hub route/catalogue list | Item-level diff with explained exclusions |
| MTA-LAB-002 | Complete MyTower lab level/cost/time extraction | P0 | MTA-LAB-001 | Full inventory and level coverage matrix |
| MTA-VAULT-001 | Reconcile three-tree v29 Vault catalogue | P0 | Tower Hub v29 and SDK pinned source | Stable node-ID crosswalk and mismatch list |
| MTA-VAULT-002 | Complete direct MyTower Vault node extraction | P0 | MyTower route availability | 116-node comparison with direct/external status |
| MTA-VAULT-003 | Reconcile all level and group unlock costs | P0 | MTA-VAULT-001/002 | Recomputed 72,987-key snapshot or documented variance |
| MTA-REL-001 | Resolve relic aggregate source conflict | P0 | Pinned SDK files + Tower Hub matching version | Provenance-backed resolution or retained unresolved status |
| MTA-BOT-001 | Complete all five Bot Standard tables | P1 | MyTower bot routes | All bots/tracks/levels/costs captured |
| MTA-BOT-002 | Complete all five Bot Plus tables | P1 | Plus mode accessible | Plus dataset independent of Standard |
| MTA-CARD-001 | Complete card catalogue and star progression | P1 | Card route inventory | All cards with rarity/effect/copies/gems |
| MTA-CARD-002 | Complete card Mastery tables and UW interactions | P1 | MTA-CARD-001 | All mastery levels and sourced interaction records |
| MTA-MOD-001 | Complete Modules catalogue and substats | P1 | Module source routes | Full family/item/rarity/substat schema |
| MTA-MOD-002 | Validate module interaction formulas | P1 | MTA-MOD-001, Help sources | Formula tests and explicit uncertainty |
| MTA-DATA-001 | Complete Data route/tab inventory | P1 | MyTower route list | All tabs/tiers/thresholds coverage |
| MTA-PATH-001 | Validate path optimizer against exact small cases | P1 | Paths formula inventory | Greedy vs exact test report and optimality labels |
| MTA-TOOLS-001 | Complete calculator schema and golden tests | P1 | Tools route inventory | Inputs/outputs/units/formula/test coverage |
| MTA-FARM-001 | Document Farm Tracker schema and aggregation | P2 | Live interface access | Field dictionary and independently checked metrics |
| MTA-PROFILE-001 | Document Profile comparison and visibility schema | P2 | Public profile test context | Field/permission/normalization matrix |
| MTA-META-001 | Standardize provenance/version metadata | P0 | Agree metadata schema | Every extracted dataset carries required metadata |
| MTA-QA-001 | Add automated data consistency validation | P0 | Dataset schema and tables | Missing-level, cumulative-cost, unit, cap and duplicate checks |

## 7. Suggested execution sequence

### Phase A — Establish trustworthy baselines
1. Agree on dataset metadata/provenance contract (MTA-META-001).
2. Recheck current MyTower routes and version.
3. Pin exact Tower Hub snapshot and SDK commit.
4. Create discrepancy register; do not overwrite source values.

### Phase B — Complete economy-critical tables
1. Workshop 48 upgrades.
2. Enhancement 18 items.
3. Labs inventory and per-level costs/time.
4. Vault node catalogue, prerequisites, and keys.
5. Build cost reconciliation and regression checks.

### Phase C — Complete combat and account domains
1. Bots Standard/Plus.
2. Cards and Mastery.
3. Modules and substats.
4. Relics and aggregate bonus.
5. Ultimate Weapons and interaction validation.

### Phase D — Validate calculators and operational features
1. Paths optimizer.
2. Tools schema and golden tests.
3. Data routes.
4. Farm Tracker.
5. Profile and comparison.

### Phase E — Integrate into Samantha decision workflow
Only after data and formulas are adequately verified:
- expose candidate costs and prerequisites;
- calculate marginal and cumulative resource cost;
- expose source confidence and version;
- estimate income/time-to-afford only from measured or explicitly assumed rates;
- compare immediate spend, saving, and partial saving;
- respect project decision horizons (Coins up to 7 days; Keys and Stones up to 10 Tournament runs);
- abstain or mark indeterminate when cost, income, prerequisites, or benefit evidence is insufficient.

This phase is dependent on the relevant Samantha contracts and acceptance tests; this report does not authorize implementation outside AUDIT.

## 8. Data quality and acceptance rules

A dataset is not complete merely because a page was visited. Completion requires:
1. Known item inventory and stable identifier where available.
2. Every expected level or explicit reason a level is unavailable.
3. Value, cost, cumulative cost, unit, cap, and prerequisites where applicable.
4. Input state and discounts/bonuses recorded.
5. Source/version/date provenance.
6. Missing/unknown values explicitly represented, never silently interpolated.
7. Internal arithmetic checks.
8. Independent sample validation.
9. Change detection against prior snapshot.
10. Clear status: observed, externally sourced, derived, inferred, approximate, disputed, or unverified.

### Recommended confidence labels

- `DIRECT_OBSERVED`: captured from the named MyTower page.
- `EXTERNAL_REFERENCE`: Tower Hub or another external source.
- `SDK_SOURCE`: exact SDK commit/source location.
- `DERIVED_VERIFIED`: calculated from identified inputs and independently checked.
- `INFERRED`: reasoned from evidence but not directly shown.
- `APPROXIMATE`: known approximation or model output.
- `DISPUTED`: sources conflict.
- `UNKNOWN`: evidence unavailable.
- `NOT_EXTRACTED`: page/field not yet captured.
- `NOT_APPLICABLE`: field does not apply, with reason.

## 9. Relationship to existing AUDIT plans and records

This report complements, and does not replace:
- `AUDIT/P5-UNIVERSAL-ACCOUNT-UNDERSTANDING-WORKFLOW-AUDIT-2026-12-06.md`
- `AUDIT/P6-SJI-ACCOUNT-RECONSTRUCTION-READINESS-AUDIT-2026-12-06.md`
- `AUDIT/P7-SDE-RESOURCE-ALLOCATION-DECISION-READINESS-AUDIT-2026-12-06.md`
- `AUDIT/P8-END-TO-END-ACCOUNT-ANALYSIS-ACCEPTANCE-PLAN-2026-12-06.md`
- `AUDIT/PROJECT-RECOMMENDATION-BACKLOG.md`
- `AUDIT/PROJECT-PROGRESS.md`

P8 defines end-to-end acceptance evidence. This report supplies domain-data and source-reconciliation work needed to make those tests meaningful. The data backlog should be linked to the central recommendation backlog in a subsequent governance update.

## 10. Final audit disposition

**Overall disposition: PARTIALLY DOCUMENTED / DATASET INCOMPLETE / SOURCE VERSION ALIGNMENT UNRESOLVED.**

Positive findings:
- Existing documentation is organized by domain.
- Source URLs and inspection limitations are often recorded.
- Several MyTower page structures and representative numeric tables are documented.
- The SDK and Tower Hub have been compared rather than blindly merged.
- Important conflicts, especially Vault structure and Relics aggregate totals, are already visible.

Outstanding risks:
- Incomplete level-by-level tables can produce wrong cost/ROI recommendations.
- Version mismatch can make a correct historical value wrong for the current game.
- Treating estimated calculator output as game mechanics can mislead strategy.
- Incomplete prerequisites and discount handling can distort total resource requirements.
- Player/run observations can be accidentally promoted into universal knowledge.
- Greedy optimization can be mislabeled as globally optimal.

**No claim is made that all tasks above are completed, all formulas have been validated, or MyTower integration is operational.** Work should resume from Phase A, then prioritize Workshop, Enhancements, Labs, and Vault before relying on those domains for resource-allocation decisions.

## 11. Source register

### Samantha repository
- Target branch: https://github.com/gamesloricca-afk/SamanthaTheTower/tree/TestAccount/MyTower.App
- Workshop.md, Labs.md, LabIndex.md, Bots.md, Cards.md, Modules.md, Relics.md, Vault.md, Data.md, Paths.md, Tools.md, Farm.md, Profile.md, UltimateWeapons.md, Help.md, Inventory.md, README.md, TheTowerSDK.md, TowerHub.md.

### Tower Hub
- Main site: https://www.tower-hub.com/
- Enhancement reference: https://www.tower-hub.com/wiki/workshop/enhancements
- Vault reference: https://www.tower-hub.com/wiki/system/the-vault
- Labs reference: https://www.tower-hub.com/wiki/labs
- Relics reference: https://www.tower-hub.com/wiki/relics

Exact routes may change; recheck availability and version before using any value in implementation.

### TheTowerSDK
- Repository: https://github.com/TmRxJD/TheTowerSDK
- Pinned commit recorded in Samantha documentation: https://github.com/TmRxJD/TheTowerSDK/commit/9a95672578fa064d71ddd54fad2ce5027a310b3a
- Treat the pinned source as historical/versioned evidence, not as an automatically current game specification.

---
**Audit note:** This file records findings and proposed work only. Any implementation or edits to TestAccount, GKB, SJI, SDE, main, or other non-AUDIT branches require their own explicit authorization.
