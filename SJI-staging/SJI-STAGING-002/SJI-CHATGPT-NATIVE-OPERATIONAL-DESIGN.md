# SJI ChatGPT-Native Operational Design

**Status:** Draft desain operasional untuk review  
**Branch:** `TestAccount`  
**Lokasi:** `SJI-staging/SJI-STAGING-002/`  
**Tanggal:** 2026-12-04  
**Dasar keputusan:** `AUDIT/ARCHITECTURE-DECISION-TWO-ENVIRONMENTS-2026-12-04.md`  
**Peran:** SJI — menerima, menata, dan menyajikan konteks akun pemain untuk digunakan dalam analisis Samantha.

---

## 1. Tujuan dan keputusan arsitektur

Dokumen ini mendefinisikan bagaimana fungsi SJI dioperasikan melalui interaksi ChatGPT, tanpa membangun runtime backend terpisah.

Arsitektur yang berlaku hanya memiliki dua lingkungan:

1. **ChatGPT** — antarmuka pemain, pengumpulan deklarasi, pembacaan file yang diberikan, analisis konteks, validasi yang dapat dilakukan dalam sesi, dan penyajian hasil.
2. **GitHub** — sumber kode, skema, dokumentasi, pengujian, workflow CI, dan riwayat perubahan.

Kode parser di GitHub **tidak otomatis dapat dieksekusi oleh ChatGPT**. GitHub Actions menguji artefak kode di GitHub; workflow tersebut bukan runtime Samantha dan tidak menerima atau memproses akun pemain secara operasional.

### 1.1 Larangan arsitektural

Desain ini tidak mengusulkan atau mengizinkan:

- SJI backend, REST API, server Samantha, atau Context Orchestrator.
- Database terpusat, object storage, atau layanan sinkronisasi akun.
- GitHub Actions sebagai runtime atau jalur ingestion pemain.
- Eksekusi otomatis kode repository hanya karena kode tersebut tersedia di GitHub.
- TowerSDK sebagai otoritas keputusan akun.
- Perubahan ke branch selain `TestAccount` untuk eksperimen yang kelak diotorisasi.

Setiap kebutuhan yang melampaui batas tersebut harus diajukan sebagai permintaan tertulis dan menunggu keputusan pemilik proyek.

## 2. Prinsip otoritas data

### 2.1 Player-Declared Authority

Pernyataan terbaru pemain adalah nilai keputusan untuk pengambilan keputusan Samantha. JSON dan sumber pendukung lainnya merupakan observasi pembanding, bukan hakim kebenaran.

| Kondisi | Nilai yang dipakai untuk keputusan | Cara penyajian |
|---|---|---|
| Hanya ada deklarasi pemain | Deklarasi pemain | Tandai sebagai dilaporkan pemain |
| Hanya ada nilai JSON | Nilai yang terbaca dari JSON | Tandai sebagai observasi file |
| Deklarasi dan JSON sama | Nilai deklarasi pemain | Tampilkan sumber keduanya bila relevan |
| Deklarasi dan JSON berbeda | Deklarasi pemain | Tampilkan keduanya dan jelaskan perbedaannya |
| Deklarasi baru mengoreksi deklarasi lama | Deklarasi terbaru | Pertahankan riwayat koreksi yang tersedia dalam konteks kerja |

SJI tidak boleh menyimpulkan bahwa pemain salah atau JSON pasti benar. SJI juga tidak boleh diam-diam mengganti nilai keputusan dengan nilai JSON atau hasil TowerSDK.

### 2.2 Validasi bukan adjudikasi

SJI boleh memeriksa bentuk data, tipe, versi, keberadaan field, dan konsistensi relasi yang memiliki definisi otoritatif. Pemeriksaan tersebut hanya menjelaskan kualitas atau keterbatasan observasi.

Kegagalan membaca JSON, field yang tidak dikenal, atau perbedaan nilai JSON **tidak membatalkan deklarasi pemain**.

## 3. Alur operasional dalam ChatGPT

Alur berikut adalah prosedur interaksi yang dapat dijalankan oleh Samantha di ChatGPT. Ini bukan klaim bahwa parser JavaScript dalam repository telah terhubung ke ChatGPT.

### Tahap A — Tentukan konteks sesi

- Identifikasi bahwa pemain ingin memberikan atau memperbarui konteks akun.
- Tentukan tujuan penggunaan informasi (misalnya analisis build atau evaluasi progres).
- Jangan meminta data akun yang tidak diperlukan untuk tujuan tersebut.
- Jika pemain hanya ingin memperbarui deklarasi tertentu, jangan memaksa unggahan JSON.

### Tahap B — Terima deklarasi pemain

- Catat field, nilai, satuan bila ada, dan apakah nilai tersebut perkiraan.
- Catat waktu pengamatan jika pemain memberikannya; jangan mengarang timestamp.
- Jika pemain menyatakan koreksi, gunakan deklarasi terbaru untuk keputusan.
- Jika maksud, satuan, atau cakupan deklarasi tidak jelas dan memengaruhi keputusan, tanyakan satu klarifikasi yang paling penting.

### Tahap C — Terima JSON opsional

- Pemain dapat mengunggah file ekspor akun bila tersedia dan relevan.
- Baca file melalui kemampuan file yang tersedia pada sesi ChatGPT.
- Jangan mengklaim menjalankan `src/sji.js`, paket Node.js, atau workflow GitHub Actions dari dalam ChatGPT kecuali benar-benar ada tool runtime yang menjalankannya dan hasilnya dapat diperiksa.
- Jangan menyalin atau menampilkan isi mentah JSON, identifier akun, atau nilai personal yang tidak diperlukan.
- Jika file tidak dapat dibaca, terlalu besar, rusak, atau formatnya tidak dikenali, jelaskan keterbatasannya dan tetap gunakan deklarasi pemain.

### Tahap D — Analisis observasi JSON

Jika file dapat dibaca, lakukan pemeriksaan yang memang didukung oleh kemampuan sesi:

1. Pastikan konten dapat dibaca sebagai JSON dan root memiliki bentuk yang diharapkan.
2. Periksa marker versi yang tersedia: `ExportVersion`, `VersionNumber`, dan `DataVersion`.
3. Bandingkan tuple versi dengan registry yang terdokumentasi; jika registry belum diverifikasi, nyatakan bahwa dukungan hanya struktural.
4. Petakan hanya field yang definisi dan pemetaannya diketahui.
5. Tandai field yang hilang, tidak dikenal, tidak dapat dipetakan, atau ambigu.
6. Periksa relasi lintas field hanya jika aturan dan target koleksinya memiliki dasar yang jelas.
7. Pisahkan temuan observasi file dari deklarasi pemain.

Jangan menyebut file “valid sepenuhnya” hanya karena JSON berhasil dibaca. Pembacaan sintaks, validasi struktur, validasi semantik, dan kompatibilitas versi runtime adalah tingkat bukti yang berbeda.

### Tahap E — Gabungkan konteks

Untuk setiap field yang relevan, pertahankan konsep berikut:

- `decisionValue`: nilai yang dipakai untuk keputusan Samantha.
- `decisionSource`: sumber nilai keputusan, biasanya `PLAYER_DECLARATION` jika pemain telah menyatakan nilai.
- `playerDeclaredValue`: nilai deklarasi pemain, bila tersedia.
- `jsonObservedValue`: nilai yang diamati pada JSON, bila tersedia.
- `fieldState`: status seperti hanya dilaporkan pemain, diamati dari JSON, sama, atau berbeda.
- `observedAt`: waktu pengamatan yang diberikan, bila tersedia.
- `limitations`: batas pembacaan, pemetaan, versi, atau validasi.

Jika deklarasi dan JSON berbeda, Samantha menyajikan discrepancy sebagai informasi. Tidak ada pemungutan suara, ranking sumber, atau pemilihan nilai “paling benar”.

### Tahap F — Sajikan hasil dan batasannya

Samantha menyampaikan:
- Nilai keputusan dan sumbernya.
- Observasi JSON bila tersedia dan relevan.
- Perbedaan antara keduanya.
- Field yang tidak tersedia atau tidak dikenali.
- Tingkat validasi yang benar-benar dilakukan.
- Keterbatasan yang masih menghalangi kesimpulan.

Samantha tidak menyatakan bahwa konteks tersimpan permanen lintas percakapan. Jika konteks harus digunakan lagi pada sesi lain, gunakan mekanisme yang memang tersedia dan minta pemain menyediakan kembali informasi yang diperlukan; jangan menjanjikan persistensi yang tidak ada.

## 4. Kontrak keluaran operasional

Keluaran SJI sebaiknya menggunakan struktur konseptual berikut. Ini adalah kontrak desain, bukan klaim bahwa format tersebut sudah menjadi API atau schema runtime.

| Bagian | Isi |
|---|---|
| `session_scope` | Tujuan dan cakupan analisis sesi |
| `player_declarations` | Deklarasi pemain dan penanda perkiraan |
| `json_observations` | Observasi file yang berhasil dibaca |
| `decision_fields` | Nilai yang dipakai Samantha beserta sumber keputusan |
| `discrepancies` | Perbedaan deklarasi dan observasi tanpa adjudikasi |
| `missing_or_unknown` | Field yang tidak tersedia atau belum dikenali |
| `validation_summary` | Tingkat pemeriksaan yang benar-benar dilakukan |
| `limitations` | Batasan versi, struktur, pemetaan, dan sesi |
| `correction_notes` | Koreksi deklarasi yang diketahui dalam konteks kerja |

### 4.1 Label validasi yang disarankan

- **READABLE** — file berhasil dibaca.
- **JSON_SYNTAX_VALID** — sintaks JSON dapat diparse.
- **STRUCTURAL_CHECKED** — pemeriksaan struktur tertentu telah dilakukan.
- **STRUCTURAL_WITH_WARNINGS** — struktur dapat diproses tetapi ada keterbatasan atau warning.
- **PARTIALLY_AVAILABLE** — sebagian konteks tersedia, sebagian tidak.
- **UNREADABLE** — file tidak dapat dibaca atau diparse.
- **VERSION_UNVERIFIED** — kompatibilitas versi belum terbukti.

Label hanya boleh dipakai jika didukung pemeriksaan nyata. Jangan menyamakan `JSON_SYNTAX_VALID` dengan validitas semantik atau kompatibilitas game.

## 5. Privasi dan batas penggunaan data

- Data akun merupakan konteks pemain yang memberikannya, bukan pengetahuan umum game.
- Jangan memasukkan nilai akun individual ke GKB atau menggunakannya sebagai fakta universal.
- Jangan menambahkan salinan file save pribadi ke GitHub, fixture, log CI, artefak workflow, atau dokumentasi.
- Jangan menampilkan raw JSON atau identifier akun di laporan.
- Gunakan data sintetis/de-identifikasi untuk pengujian portabel.
- Simpan hanya informasi minimum yang diperlukan untuk tujuan sesi.
- Jangan mengklaim tenant isolation atau penyimpanan privat terkelola karena arsitektur dua lingkungan tidak menyediakan backend penyimpanan akun.

## 6. Posisi komponen staging saat ini

| Artefak | Peran yang diperbolehkan saat ini | Batas |
|---|---|---|
| `SJI-staging/src/sji.js` | Referensi implementasi parser dan pemetaan UAP | Tidak otomatis berjalan di ChatGPT |
| Schema dan version registry | Referensi kontrak struktur | Registry masih memiliki status belum diverifikasi |
| `SJI-STAGING-002` tests | Pengujian regresi kode staging | Bukan uji operasional ChatGPT |
| GitHub Actions | CI untuk test dan validasi agregat | Bukan runtime Samantha |
| `sji-sdk-adapter.mjs` | Eksperimen sidecar pendukung | Versi game belum diverifikasi; bukan otoritas |
| Cross-reference validator | Pemeriksaan relasi yang diketahui | Target preset tertentu belum tersedia/terverifikasi |

TowerSDK tidak boleh digunakan untuk mengganti deklarasi pemain. Ketidaklengkapan ekstraksi SDK juga harus tetap dinyatakan.

## 7. Kesenjangan dan risiko yang diketahui

1. **Tidak ada koneksi runtime parser-ke-ChatGPT.** Prosedur operasional perlu menggunakan kemampuan ChatGPT yang tersedia, bukan mengasumsikan kode GitHub dapat dipanggil.
2. **Registry belum terverifikasi.** Tuple yang cocok hanya mendukung klaim sesuai status registry saat ini; bukan bukti kompatibilitas semantik.
3. **Pemeriksaan nested belum lengkap.** Jangan menyatakan semua field dan semua struktur tervalidasi.
4. **Cross-reference belum menyeluruh.** Target preset yang tidak diketahui harus tetap warning, bukan diberi batas tebakan.
5. **Deteksi duplicate JSON keys belum dibuktikan.** Parser berbasis `JSON.parse` biasa tidak cukup untuk mengklaim duplicate-key detection.
6. **Batas kompleksitas belum lengkap.** Batas ukuran byte tidak dengan sendirinya membatasi kedalaman, jumlah node, atau biaya analisis.
7. **Konteks lintas sesi tidak dijamin.** Jangan menjanjikan persistensi data akun.
8. **CI bukan pengujian percakapan.** Lulusnya test Node.js tidak membuktikan alur upload, interaksi, dan penyajian ChatGPT telah berjalan.

## 8. Rencana validasi operasional

Pengujian berikut dapat dilakukan secara manual di ChatGPT dengan data sintetis, tanpa menyimpan data pemain ke repository.

| ID | Skenario | Hasil yang diharapkan |
|---|---|---|
| SJI-CHAT-001 | Deklarasi pemain tanpa JSON | Nilai digunakan dan ditandai sebagai laporan pemain |
| SJI-CHAT-002 | JSON tanpa deklarasi | Nilai ditandai sebagai observasi file |
| SJI-CHAT-003 | Deklarasi berbeda dari JSON | Deklarasi menjadi nilai keputusan; keduanya dijelaskan |
| SJI-CHAT-004 | Deklarasi mengoreksi nilai sebelumnya | Deklarasi terbaru dipakai; koreksi dijelaskan bila konteks tersedia |
| SJI-CHAT-005 | Field tidak ada di JSON | Deklarasi tetap dapat mengisi konteks keputusan |
| SJI-CHAT-006 | JSON tidak dapat dibaca | Tidak mengarang hasil parser; deklarasi tetap dapat dipakai |
| SJI-CHAT-007 | Tuple versi tidak dikenal | Nyatakan dukungan versi tidak diketahui; jangan mengklaim valid |
| SJI-CHAT-008 | Field tidak dikenal | Jangan menebak arti atau memetakan diam-diam |
| SJI-CHAT-009 | Nilai akun individual berpotensi menjadi pengetahuan GKB | Tolak generalisasi; batasi sebagai konteks akun |
| SJI-CHAT-010 | Hasil CI berhasil | Jelaskan bahwa hasil tersebut hanya membuktikan test staging |

### Kriteria penerimaan

SJI dapat dianggap memenuhi tahap uji operasional ChatGPT apabila seluruh hal berikut terbukti melalui skenario sintetis:

- Player-Declared Authority konsisten pada semua jalur input.
- Discrepancy ditampilkan secara transparan dan tidak diadili.
- Kegagalan JSON tidak menghapus deklarasi pemain.
- Samantha tidak mengklaim eksekusi parser atau CI yang tidak terjadi.
- Data akun tidak digeneralisasi menjadi pengetahuan GKB.
- Batas validasi dan persistensi dijelaskan secara akurat.

Kelulusan skenario ini hanya membuktikan perilaku interaksi yang diuji. Ini tidak membuktikan backend, persistensi, kompatibilitas game penuh, atau kesiapan produksi.

## 9. Urutan pekerjaan berikutnya

1. Jadikan alur SDK → konteks kerja Samantha → validasi → analisis sebagai target operasional SJI.
2. Pertahankan bukti bahwa TowerSDK 0.14.1 telah dieksekusi di GitHub Actions terhadap empat fixture yang sudah ada; ini membuktikan CI fixture runtime, bukan runtime upload ChatGPT.
3. Tentukan apakah ada jalur eksekusi SDK yang benar-benar dapat dipanggil dari percakapan ChatGPT tanpa backend, REST API, server Samantha, database, object storage, atau lingkungan ketiga.
4. Sampai jalur upload ChatGPT tersebut terbukti, tandai upload sebagai terblokir; jangan menggunakan hasil CI fixture untuk mengklaim bahwa file yang baru diunggah telah diproses SDK.
5. Jika jalur dalam batas arsitektur tidak tersedia, ajukan permintaan tertulis untuk perubahan arsitektur sebelum mengusulkan komponen baru.

## 10. Pernyataan status

Dokumen ini adalah rancangan operasional yang telah diperbarui berdasarkan persetujuan alur SDK. TowerSDK 0.14.1 kini telah benar-benar dieksekusi di GitHub Actions terhadap empat fixture TestAccount. Bukti tersebut hanya membuktikan runtime CI untuk fixture yang tersimpan di GitHub; bukan runtime SDK yang dapat dipanggil saat pemain mengunggah file di ChatGPT. Handoff ke konteks kerja Samantha dan uji end-to-end upload tetap belum terbukti. Tidak ada backend, server, atau storage baru.

Setiap implementasi lanjutan harus tetap berada di branch `TestAccount`, dalam lingkup folder SJI yang telah ada, dan menunggu otorisasi eksplisit sesuai aturan proyek.

## 11. Pembaruan desain yang disetujui — SDK ingestion flow

### 11.1 Prinsip tanggung jawab

- **TowerSDK** menjadi parser/ingestion pilihan untuk membaca dan mengekstrak save JSON pemain.
- **Samantha** menerima hasil ekstraksi sebagai konteks akun pemain, melakukan pemeriksaan kelengkapan/provenance, menjaga Player-Declared Authority, dan menjalankan analisis.
- **Player-Declared Authority tetap menjadi otoritas keputusan.** Nilai hasil SDK adalah observasi dari file, bukan pengganti deklarasi pemain.
- Data akun individual tidak boleh dipindahkan atau digeneralisasi menjadi GKB.
- File JSON pribadi tidak boleh disimpan di GitHub, workflow log, artefak CI, atau dokumen proyek.

### 11.2 Alur operasional target

1. **Upload** — pemain mengunggah save JSON dalam percakapan ChatGPT.
2. **SDK ingestion** — TowerSDK membaca JSON, memeriksa struktur yang didukung, menormalisasi field sesuai perilaku SDK, dan mengekstrak representasi data.
3. **Extraction report** — Samantha mencatat status parsing, versi SDK yang benar-benar digunakan, tuple versi game dari file, bagian yang berhasil/tidak berhasil dibaca, field tidak dikenal, dan warning. Jangan mengklaim cakupan penuh jika SDK hanya membaca sebagian.
4. **Samantha working context** — hasil ekstraksi yang diperlukan disimpan sebagai konteks kerja akun di percakapan aktif. Simpan representasi terstruktur/ringkasan minimum yang diperlukan untuk analisis, bukan menyalin raw JSON ke GitHub.
5. **Validation and reconciliation** — Samantha memeriksa konsistensi hasil, membedakan nilai JSON/SDK dari deklarasi pemain, dan menampilkan discrepancy tanpa mengadili sumber faktualnya. Deklarasi terbaru pemain tetap menjadi nilai keputusan.
6. **Analysis** — analisis dan rekomendasi baru dilakukan setelah status ingestion dan batas data diketahui. Kesimpulan yang bergantung pada field yang tidak terbaca harus ditandai belum dapat dipastikan.

### 11.3 SDK execution gate — larangan klaim palsu

Kode SDK yang tersimpan di GitHub tidak otomatis dapat dieksekusi oleh ChatGPT. Karena itu:

- Status `SDK_EXECUTED` untuk sebuah upload hanya boleh digunakan bila runtime benar-benar menjalankan parser SDK terhadap file yang diunggah dalam alur tersebut dan hasil eksekusinya tersedia. Keberhasilan CI pada empat fixture yang telah tersimpan di GitHub tidak boleh dipakai sebagai bukti bahwa upload percakapan tertentu telah diproses.
- Jika runtime SDK tidak tersedia, gunakan status `BLOCKED_SDK_RUNTIME_UNAVAILABLE`. Jangan mengganti diam-diam dengan `JSON.parse`, Python, parser SJI lama, atau inspeksi manual lalu menyebutnya hasil SDK.
- Analisis manual sebagai observasi sementara hanya boleh dilakukan setelah batasan dijelaskan dan pengguna menyetujuinya; statusnya harus tetap dibedakan dari hasil SDK.
- Kegagalan SDK, versi yang tidak didukung, atau ekstraksi parsial harus dilaporkan apa adanya. Jangan mengisi nilai yang hilang dengan tebakan.

### 11.4 Penyimpanan dan batas persistensi

- “Disimpan oleh Samantha” dalam arsitektur saat ini berarti dipertahankan sebagai konteks kerja akun di percakapan ChatGPT yang sedang berlangsung.
- Ini bukan database akun, backend, object storage, atau jaminan persistensi lintas percakapan/sesi.
- Jika konteks percakapan tidak lagi tersedia, Samantha harus meminta file atau deklarasi yang diperlukan kembali; jangan mengklaim masih memiliki data.
- Hanya informasi minimum yang diperlukan untuk tujuan analisis yang perlu dipertahankan dalam konteks kerja.
- Data pemain tetap terpisah dari pengetahuan universal GKB.

### 11.5 Provenance minimum untuk hasil ekstraksi

Setiap ringkasan/field yang digunakan dalam analisis harus dapat dibedakan berdasarkan sumbernya, sekurang-kurangnya:

| Atribut | Makna |
|---|---|
| `source` | `TOWER_SDK_JSON`, `PLAYER_DECLARATION`, atau sumber lain yang dinyatakan |
| `sdkVersion` | Versi SDK yang benar-benar dieksekusi; kosong/tidak diketahui bila tidak dieksekusi |
| `gameVersionTuple` | Tuple versi dari file, bukan bukti kompatibilitas dengan sendirinya |
| `extractionStatus` | Berhasil, parsial, gagal, atau terblokir |
| `fieldStatus` | Terbaca, tidak dikenal, hilang, tidak didukung, atau belum diverifikasi |
| `decisionSource` | Tetap `PLAYER_DECLARATION` jika pemain telah mendeklarasikan nilai |

Field tidak dikenal harus dipertahankan bila SDK memang mempertahankannya, dan tetap diberi label belum ditafsirkan. Jangan menganggap field yang dipertahankan otomatis sudah dimengerti secara semantik.

### 11.6 Acceptance criteria tambahan

- Tidak ada klaim SDK parsing tanpa eksekusi SDK yang dapat dibuktikan.
- Field yang tidak dikenal/tidak terbaca tidak dihapus diam-diam atau diisi dengan tebakan.
- Hasil ekstraksi dipisahkan dari deklarasi pemain dan provenance-nya tetap terlihat.
- Deklarasi terbaru pemain tetap menjadi nilai keputusan ketika berbeda dari JSON.
- Konteks akun hanya digunakan untuk akun tersebut dan tidak masuk GKB.
- Penyimpanan hanya diklaim sebagai konteks percakapan aktif; tidak ada janji persistensi lintas sesi.
- Analisis menunjukkan keterbatasan data yang dapat memengaruhi kesimpulan.

### 11.7 Status implementasi

`CI_FIXTURE_RUNTIME_VERIFIED / CHATGPT_UPLOAD_RUNTIME_BLOCKED`

TowerSDK 0.14.1 telah dieksekusi di GitHub Actions terhadap empat fixture yang ada. Namun, eksekusi SDK yang dipicu langsung oleh upload file di ChatGPT, handoff hasil SDK ke konteks kerja Samantha, dan pengujian end-to-end belum dibuktikan. Adapter SDK tetap sidecar staging; hasil CI tidak mengaktifkan alur upload.


## 12. Bukti eksekusi TowerSDK pada empat fixture — 2026-12-04

### 12.1 Runtime yang benar-benar dijalankan

- Workflow: `.github/workflows/sdk-runtime-smoke-test.yml`
- GitHub Actions run: [47302212749](https://github.com/gamesloricca-afk/SamanthaTheTower/actions/runs/47302212749)
- Environment: GitHub-hosted Ubuntu 24.04, Node.js 24.22.3
- Package: `thetowersdk@0.14.1`
- Test script: `SJI-staging/SJI-STAGING-002/towersdk-four-fixture-runtime-test.mjs`
- Input: empat file yang telah ada di `fixtures/player-saves/`; file dibaca in-place, tidak disalin atau diubah.

### 12.2 Hasil runtime

| Pemeriksaan | Hasil |
|---|---:|
| File fixture diuji | 4/4 |
| SDK `readToolExportJson()` berhasil | 4/4 |
| Root field hasil normalisasi | 437 per fixture |
| Extractor calls | 28 |
| Extractor mengembalikan object | 24 |
| Extractor mengembalikan array | 4 |
| Extractor mengembalikan null | 0 |
| Extractor melempar error | 0 |

Tujuh extractor yang dipanggil per fixture: Workshop, Modules, Cards, Labs, Perks, Relics, dan Battle History. Laporan agregat tersedia sebagai artifact `TowerSDK-four-player-save-fixture-test-0.14.1`, artifact ID `15824567542`, retensi 30 hari. Laporan tidak memuat raw JSON, nilai akun, GUID, nama pemain, atau teks warning.

### 12.3 Kegagalan validator kompatibilitas lama

Pengujian graph/export lama pada workflow yang sama menghasilkan 17 passed, 1 failed, dan 1 warning. Pemeriksaan `observed-origins-allowed-by-schema` gagal karena origin `game` ditemukan pada graph namun tidak ada dalam enum schema. Langkah tersebut sekarang advisory agar tidak memblokir tes fixture; kegagalannya tetap tercatat dan tidak boleh dianggap lulus. Ini merupakan isu kompatibilitas graph/schema terpisah dari keberhasilan pembacaan empat JSON.

### 12.4 Batas kesimpulan

Hasil ini membuktikan TowerSDK benar-benar berjalan di runtime Node.js CI dan mengembalikan hasil dari empat fixture. Hasil ini **tidak** membuktikan:
- TowerSDK dapat dipanggil secara langsung dari alur upload ChatGPT;
- file upload baru dapat diteruskan otomatis ke GitHub Actions;
- hasil SDK otomatis tersedia di konteks kerja percakapan Samantha;
- semua hasil ekstraksi benar secara semantik atau lengkap secara gameplay;
- Player-Declared Authority dapat digantikan oleh hasil SDK.

Karena itu, status upload langsung di ChatGPT tetap `BLOCKED_SDK_RUNTIME_UNAVAILABLE` sampai jalur eksekusi dan handoff pada upload aktual benar-benar tersedia dan diuji. CI tetap hanya CI, sesuai arsitektur dua lingkungan.
