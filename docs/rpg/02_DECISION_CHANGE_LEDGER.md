# 02 — Decision & Change Ledger + Conflict & Open Questions Register

**Status:** `PARTIAL — CHAT HISTORY NOT YET AUDITED` · Dibuat Min 22 Nov 2026 · Lihat [01 Audit](01_SOURCE_AUDIT_AND_BASELINE.md).

**Kode bukti:** `T` = pesan owner verbatim di transkrip sesi ini (waktu WITA) · `S` = **turunan dari ringkasan saya** (kata asli owner tidak tersedia; konten dipertahankan, bukan kutipan) · `A` = lampiran owner · `B` = brief sub-agent buatan saya · `R` = repo/handoff · `V15§n`/`V3:id` = sumber baseline.
**Label bukti** (Brief §2.3): CC = CONFIRMED—CURRENT · CS = CONFIRMED—SUPERSEDES V15/V3 · CR = CONFIRMED—RETAINED · RQ = REQUESTED—NOT YET APPROVED · PL = PLANNED—NOT IMPLEMENTED · IU = IMPLEMENTED—UNVERIFIED · IV = IMPLEMENTED—VERIFIED · CF = CONFLICT—OWNER DECISION REQUIRED · UK = UNKNOWN/NOT FOUND.
**Aturan:** satu keputusan per baris; saran Claude **tidak** dijadikan keputusan owner (dipisah di §C "Usulan Claude").

---

## A. Proses, tata kelola, platform

| ID | Tanggal | Sistem | Baseline sebelumnya | Instruksi owner terbaru | Aturan berlaku sekarang | Bukti | Status |
|---|---|---|---|---|---|---|---|
| D-001 | 22/11 09:22 | Proses | Framework §10 | "Do not start implementation yet… present for approval… after approval implement incrementally, test actual results, update documentation, maintain handoffs" | Dokumentasi dulu; implementasi hanya setelah persetujuan; uji hasil nyata; handoff tiap sesi | T, Framework | CC |
| D-002 | 22/11 14:23 | Proses (pengecualian) | D-001 | "Lanjut, ini gambar… ganti dgn ini karena yg sebelumnya bermasalah terkait plagiat" | Satu-satunya pekerjaan aset yang dijalankan pada fase dokumentasi, atas perintah eksplisit (lihat D-031) | T | CC · IU |
| D-003 | 22/11 09:22 | Otoritas sumber | Framework §2 | V15 = baseline sistem, V3 = baseline cerita; instruksi eksplisit belakangan menang; ringkasan owner ≠ riwayat lengkap; jangan mengarang riwayat | Urutan Brief §2.1 (dikonfirmasi owner dalam pesan; Framework minta konfirmasi default → Q-10) | T | CC |
| D-004 | 22/11 09:22 | Prioritas | — | "Prioritaskan task sebelumnya… lanjutkan dulu yg terpotong karena limit" (diulang ≥3×) | Pekerjaan lama yang sudah disetujui didahulukan atas permintaan baru | T | CC |
| D-005 | 22/11 09:22 | Komunikasi | Framework §9 | Jangan klaim tes/penyelesaian tanpa bukti | Label PASS/FAIL/NOT TESTED/BLOCKED; bahasa Indonesia | T, Framework | CC |
| D-006 | 21/11 07:27 | Agent | Sub-agent dipakai 17 & 20/11 | "Jgn gunakan agent… Kerjakan satu persatu aja" | Tanpa sub-agent; kerja berurutan | S | CC |
| D-007 | 20/11 18:53 | Git | — | Push progresif ke GitHub | Push berkala ke cabang kerja (bukan `claude-today2` sebelum bersih) | S | CC · sebagian |
| D-008 | 21/11 07:27 + handoff | Basis/rilis | `claude-today2` berisi placeholder | Basis rilis #429 (`4aa649d`); target `claude-today2`; **jangan build/publish APK tanpa izin**; jangan memulihkan kode/dok legacy; pertahankan Home (Game, Daily Login, Settings), Floating Control, audio/CRI, updater, access/login, tema | Batasan keras proyek | R (handoff), S | CC |
| D-009 | 21/11 07:27 | Engine | Phaser + pipeline PXL | Hapus Phaser/PXL & isi lama halaman Game; engine Canvas 2D sendiri | Canvas 2D kustom (`mountGame`) | S, R | CC · IU (`8b5d0f4`) |
| D-010 | 22/11 09:22 | Renderer/platform | Canvas 2D | Pilih renderer (WebGL/lain/kustom) sesuai kebutuhan V15; offline; mulus; acuan **Tecno Spark Go 1 4 GB**; opsi grafis di Options (radius visibilitas NPC/gerak, efek) | Persyaratan CC; **keputusan teknis didelegasikan** → [SDD §3](06_SDD.md) / ADR-001 (rekomendasi, belum disetujui) | T | CC (persyaratan) · RQ (pilihan) |
| D-011 | 22/11 09:22 | UI portrait | — | Layar penuh portrait; HUD harus berfungsi di mini-window | Layout 340–460 px logis; HUD adaptif | T, S | CC · IU |

## B. Terminologi & sistem V15 (perubahan pasca-V13)

| ID | Tanggal | Sistem | Baseline | Instruksi | Aturan sekarang | Bukti | Status |
|---|---|---|---|---|---|---|---|
| D-020 | 21/11 07:27 | Terminologi | V13: Spirit Realm/Ring/Pressure/Martial Soul/Spirit Beast/Dark Vienna/pita warna usia | V15 menggantikan: **Guanghuan, Origin, Origin Beast, Origin Devourer**, Origin Parts; hapus istilah lama & pita warna usia | Pakai istilah V15 saja. Residu: nama monster "Spirit …" (→ C-08) | V15 changelog, S, R `777611e` | CS · IU |
| D-021 | 21/11 07:27 | BGM hari | v9: BGM per realm/zip | *The_Unfortunate_Sleeping_God.mp3* menggantikan BGM day in-game | Track `day` = lagu ini | S, A `65cf038d` | CS · PL (belum dipastikan ter-bundle; native CRI belum ada) |
| D-022 | 21/11 07:27 | Aset | — | Aset bangunan **harus dibuat** | Lihat D-070 | S | CC · PL |
| D-023 | 20/11 13:56 | Audio | WebView audio | **CRIWARE ADX** via engine yang sama; game punya BGM/beatmap/SFX terpisah dari audio Pocket | Jalur `criGame*` (12 channel, lihat C-05) | S | CC · PL (native belum) |
| D-024 | 20/11 13:55 | Audio/ritme | — | v9 + zip BGM → BGM game + beatmap | `beats.json` 5 lagu; kunci chart "realm 1–9" (label lama) | S, A | IU · perlu rework (D-053) |

## C. UI/HUD, dialog, ikon (sesi 20–21 Nov, turunan ringkasan)

| ID | Tanggal | Sistem | Instruksi (isi dipertahankan) | Aturan sekarang | Bukti | Status |
|---|---|---|---|---|---|---|
| D-030 | 21/11 22:44 | Menu | Wallpaper baru + warna tombol/judul disesuaikan warna dominan | — **digantikan oleh D-031** | T | Superseded |
| **D-031** | **22/11 14:23** | **Menu** | "ganti dgn ini (GIF/bergerak) karena yg sebelumnya bermasalah terkait plagiat" | Wallpaper = `d625b69a` (WebP animasi 182 KB, loop 2,96 s). Judul/tombol tetap palet jade/amber. **Wallpaper lama (`f7ca4fbf`) dibuang dari working tree.** Tombol dipindah ke **kiri** & plat dicerminkan (keputusan tata letak **Claude** → Q-01) | T | CS (atas D-030) · IU (headless OK; perangkat NOT TESTED). ⚠ Cabang remote `rpg/wip-v15` masih memuat gambar lama (→ Q-02) |
| D-032 | 21/11 17:22 | Dialog | Opsi dialog seperti gambar; sentuhan **tidak langsung terpilih**, hanya memindah pointer; area bust OK; **posisi bust sesuai yang disebut sebelumnya di percakapan** | Pointer-konfirmasi 2 ketuk. Posisi bust persis: **UK** (kata asli hilang) | S | CC · IU (`dialogue.js`); posisi = NEEDS VERIFICATION |
| D-033 | 21/11 17:25 | Dialog | Bust bergetar saat bicara; sedikit gelap bila NPC sisi lain bicara | Sesuai | S | CC · IU |
| D-034 | 21/11 17:29 | Dialog | Pertahankan gaya box lama (lampiran = milik orang lain) | Jangan salin gaya lampiran itu | S | CC |
| D-035 | 21/11 17:31 | HUD | HUD referensi owner = **acuan utama**; buat ulang termasuk tempat HP, nama, peta, area UI lain | HUD kuning/hitam bersudut sesuai referensi | S | CC · **WIP rusak** |
| D-036 | 21/11 17:32 | Ikon skill | Buat sendiri, bukan seperti contoh (cacat); **setiap skill beda ikon** | Ikon unik per skill (tanda kanji di atas wajik) | S | CC · WIP (tak ter-commit) |
| D-037 | 21/11 02:28 | Ikon skill | Ikon bergantung skill yang dipasang; gaya Timur minimalis jp/cn/kr | Digabung dengan D-036 | S | CC · WIP |
| D-038 | 21/11 17:35 | Sistem | Node Meridian Web & **seluruh sistem V15/terbaru harus dibangun dulu bila belum selesai** | Lihat §D (status per sistem) | S | CC · sebagian |
| D-039 | 21/11 22:41 | HUD | Pertanyaan: apakah HUD & ikon masing-masing skill sudah sesuai inspirasi? | Jawaban: **belum** (HUD ditahan) | S | — |
| D-040 | 20/11 13:59 / 14:02 | Auto/Automation | Gaya UI referensi; auto-draw & automation | Slot cepat, Auto Draw, menu Automation | S | IU (`auto.js`); entri menu pause belum |
| D-041 | 17–21/11 | Karakter | Model karakter 8 arah, 15 model, wajah, bagian modular; `ronin_mask` + 7 karakter tambahan | Lihat backlog | S/B | IU sebagian; `ronin_mask` status NEEDS VERIFICATION |

## D. Pesan verbatim 21/11 22:44 → 22/11 (T)

| ID | Waktu | Sistem | Instruksi owner (isi tepat) | Aturan sekarang | Status |
|---|---|---|---|---|---|
| D-042 | 22/11 04:25 | Air/HUD | Contoh air (gambar+video); "Jgn lupa hud game juga" | Air tiga lapis (V15 §23.3) + HUD | Air: IU (headless, `water.js` tak ter-commit) · HUD: PL |
| D-043 | 04:40 | Air | Genangan (puddle) **memantulkan bayangan/siluet player** seperti air umumnya; **riak saat diinjak** | Pantulan + riak injak | PL |
| D-044 | 04:40 | Air/Peta | Sungai, kolam, atau yang terlalu dalam **tidak bisa diinjak/dilewati** | Hanya air dangkal yang walkable | PL |
| D-045 | 04:40 | Lingkungan | **Bayangan awan** yang lewat belum ada | Bayangan awan siang hari (V15 §23.1) | PL |
| D-046 | 04:40 | HUD | Bar EXP **tipis, cakep, horizontal di bawah layar**; jangan di tempat HP/Qi | Bar EXP tipis di tepi bawah | PL |
| D-047 | 09:22 | HUD | Bar **Satiety yang berfungsi** di bawah bar Qi (setelah tugas sebelumnya) | Satiety sesuai V15 §19 (kuras bertahap, melambat tiap breakthrough; konsumsi otomatis saat absorpsi) | PL (data ada, bar belum) |
| D-048 | 09:22 | Aset | Bangunan sekarang "tempelan sangat jelek" → ganti yang **proper**, gaya cocok dengan yang ada; **cari referensi internet** untuk bangunan lain | Lihat C-01 & D-070 | PL |
| D-049 | 09:22 | Aset | Cek aset NPC yang sudah dikirim | 96 NPC dari 4 sheet belum dipotong | PL |
| D-050 | 09:22 | Dunia | Tiap area luas, terutama area mob | Ukuran area ↑ (angka: usulan di PRD) | PL |
| D-051 | 09:22 | Mob | Area mob **dipisah menurut kategori level**; tiap kategori **3–4 pilihan mob** dengan **drop setingkat berbeda** | Zona per bracket level; 3–4 spesies/bracket | PL |
| D-052 | 09:22 | Mob | Level terlalu jauh di bawah → mob **mudah ter-taunt**; player terlalu tinggi → mob terkena **debuff (fear)** & damage **lebih terasa** | Perilaku level-gap (angka = usulan, belum disetujui) | PL (sebagian di `combat.js`) |
| D-053 | 09:22 | Transisi area | Transisi benar secara logika; **jangan muncul tiba-tiba di tengah map** kecuali portal | Pintu masuk/keluar nyata (selaras V3 aturan transisi) | PL |
| D-054 | 09:22 | Mob | Bar HP mob **disembunyikan** kecuali sedang menyerang/diserang | — | PL |
| D-055 | 09:22 | HUD | Ikon skill kosong punya **frame versi kosong** | — | PL |
| D-056 | 09:22 | HUD | Mode **auto** punya penanda **cahaya berputar** (pada frame skill / tempat cocok), warna kuat sesuai konsep | — | PL |
| D-057 | 09:22 | Feedback | Pop-up damage & **layar bergetar** saat memukul/dipukul "sesuai yang gw mau di convo" (V15 §24 + instruksi awal **tak terpulihkan**) | V15 §24 jadi acuan sementara | PL (jejak awal UK) |
| D-058 | 09:22 | Kamera | Kamera **tidak terlalu mengikuti gerak kecil**; mulus | Dead-zone + smoothing | PL |
| D-059 | 09:22 | Air | Air yang bisa diinjak: **kedalaman terlihat** (kaki agak tenggelam), **melambat**, **riak sesuai arah kaki**; **hit** pada air terasa & beriak | — | PL |
| D-060 | 09:22 | Menu | Gambar menu yang beranimasi **jangan beku** | Berlaku untuk wallpaper baru (D-031) | CC · IU (animasi terverifikasi headless) |
| D-061 | 09:22 | UI input | Perilaku pointer opsi dialog berlaku ke **semua menu game termasuk main menu** | Ketuk-1 pindah, ketuk-2 konfirmasi di semua menu | PL (dialog IU; menu lain belum) |
| D-062 | 09:22 | Quest/Log | Tab quest **fleksibel**, memanjang sesuai jumlah quest, **dibatasi**; bagian dalam scroll enak **per satu item**; area kiri-bawah yang lengang = **log kill/loot teks saja** (tanpa panel, kecil, naik ke atas sampai batas tab quest) | — | PL |
| D-063 | 09:22 | Loot | Perolehan item muncul **di tengah layar, sedikit di atas player**: ikon kecil + nama + tier, stroke sesuai rarity, ujungnya keterangan level/jenis (mis. EQP); rujuk RPG jp/kr/cn | — | PL |
| D-064 | 09:22 | NPC | NPC yang diajak bicara: **outline tipis bercahaya**; kamera **fokus bokeh** | — | PL |
| D-065 | 09:22 | Waktu | Siklus hari **berfungsi** sesuai waktu in-game: transisi sore/malam, cahaya benar; bayangan logis saat melewati obor/api; BGM | V15 tak merinci (tambahan owner) | PL (jam `clock.js` ada) |
| D-066 | 09:22 | Lingkungan | Siang: bayangan awan; malam (bulan terang & tidak hujan): ada juga; **danau memantulkan langit** (bintang, bulan, awan) logis | — | PL |
| D-067 | 09:22 | Audio | Malam: **BGM lebih pelan** (juga "lebih lambat") | Mekanisme belum ditetapkan → Q-05 | PL |
| D-068 | 09:22 | Ritme | Aura Repulsion = **game ritme proper**: analisis tiap lagu (bass, melodi, dst.) → beatmap; BPM & kesulitan dari kesulitan; rujukan osu!/lainnya; **bukan lingkaran bila melodi tak putus → jalur panjang**; **mekanik V15 tetap** | → C-03 | PL (rework dari `aura.js`) |
| D-069 | 09:22 | Rencana | "Bangun dulu semua ini jadi **rencana padat** baru kerjakan" | Paket dokumen ini | CC |
| D-070 | 09:22 | Aset bangunan | (lihat D-048) — gaya cocok; referensi internet | Pipa aset: sheet Kultivasi (hanok) → ubin/bangunan terintegrasi | PL |
| D-071 | 09:23 | Info | "Tdi ada aktifkan skill Claude, Ada gk?" | Dijawab: ada 8 skill game-dev (aset, dialog, AI, game-feel, UI/UX, performa, RPG, save) | — (informasi) |
| D-072 | 22/11 14:35 | Verifikasi | — | Pesan 09:22 dikirim ulang sebagai lampiran teks (`caa83875`), isi identik | Kata asli D-034…D-070 terkonfirmasi verbatim | T | — |
| D-073 | 22/11 19:28 | Menu utama | Menu tombol kanan/kiri polos (D-031) | "ada sedikit perubahan menu, contohnya seperti attachment dan file satunya untuk digunakan" — mock + PNG frame transparan (941×1672) berisi tombol 新規/再開/記録/設定/終了, pita 深淵の記録, header "THE POCKET ARCHIVE // SPECIAL ARCHIVE ISSUE" | Menu = frame kertas milik owner; wallpaper GIF di jendela; logo MERZKAVA di jendela atas; plat tombol baked = area sentuh; label "新規 再開 記録 設定 終了" mengikuti **berkas** (bukan teks mock yang sedikit berbeda) | T, A `288cd1f2`/`00d3e65e` | CS (atas D-031 tata letak) · IU (headless: render 2 viewport, tanpa error konsol) |
| D-074 | 22/11 19:29 | Menu utama | Plat kanan-bawah bertuliskan "MERZKAVA V // SYSTEM MAIN MENU / ALL RIGHTS RESERVED // DEVELOPER VER. 1.0.4" | "Tulisan bawah kanan kosongkan, tulisan developer tester pindah kesitu" | Teks plat dihapus dari gambar; di situ tampil `ROLE · nama` (mis. "DEVELOPER · Tester") sebagai teks hidup | T | CC · IU |
| D-075 | 22/11 19:28 | HUD | HUD ditahan (D-035) | "hud ui in game belum juga" (laporan ketiga) | HUD adalah prioritas P0 pertama saat implementasi dilanjutkan | T | CC · PL |
| D-076 | 22/11 19:28 | Menu dalam | Panel menu memakai gaya lama (`game.css`) | "tolong permak bagian dalam menu nya juga, seperti dalam tab navigasi semuanya, misal bag, dalamnya menu nya jga harus cakep, **semua menu yg ada termasuk meridian web**" | Semua panel (Bag, Skill, Karakter, Equipment, Node/Meridian Web, Quest, Opsi, Archive, dst.) di-reskin; bahasa visual → Q-14 | T | CC · PL |
| D-077 | 22/11 19:28 | Proses | D-001 (dokumentasi dulu) | "lanjutkan" disertai permintaan implementasi konkret | Pesan-pesan 14:23 & 19:28 diperlakukan sebagai izin eksplisit **hanya** untuk butir yang disebut (wallpaper, frame menu, HUD, reskin menu dalam). Selebihnya tetap menunggu persetujuan paket dokumen | T | CC (penafsiran Claude → konfirmasi di laporan) |
| D-078 | 22/11 19:37 | Proses | D-072 | Pesan 09:22 dikirim ulang lagi (lampiran `12b07614`, setelah "[Request interrupted by user]"); isi sama dengan butir D-034…D-070. Penegasan: "bangun dulu semua ini jadi rencana padat baru kerjakan"; "selalu kerjakan task yang belum selesai dan rencana di sesi ini dulu"; bar Satiety **setelah** semua task sebelumnya (mis. setelah aset bangunan diganti) | Urutan kerja: tugas terpotong lama dulu → baru butir baru. Slot Satiety dicadangkan di tata letak HUD, **pengisian fungsional menyusul** setelah tugas lama (BL-012). Tidak ada butir baru | T | CC |

## E. Aturan V15 yang **dipertahankan** (CR) — ringkas; teks otoritatif tetap di V15

| ID | V15 | Aturan (angka persis) | Status impl. |
|---|---|---|---|
| R-01 | §17–18 | Lv 1 pra-awakening (tanpa slot); awakening sekali; Slot 1 terbuka setelah awakening; Lv tetap 1 sampai absorpsi pertama; **Initiate Lv 2–74**, Adept 75–148, Elder 149–222, Monarch 223–296, King 297–370, Ancestor 371–444, Emperor 445–518, Sovereign 519–592, Primordial 593–666; slot 2–9 terbuka di Lv 74/148/222/296/370/444/518/592 bila slot sebelumnya terisi | IU |
| R-02 | §18 | Roll 1–100: Common 1–30, Uncommon 31–57, Rare 58–77, Epic 78–89, Legendary 90–97, Myth 98–100; mutasi dasar 10% (risiko, bukan jaminan); rarity ≠ kualitas bawaan | IU |
| R-03 | §22 | Independent 3 Xuan Gold 76 Xuan Silver / Imperial Public Subsidized 10 Xuan Silver; Proof Token sudah termasuk; rute bayar tak mengubah odds; Akademi **tak** berperan | IU |
| R-04 | §19 | Origin Devourer (Forced Extraction / Voluntary Surrender) wajib; ≠ Absorpsi; 9 Origin Part ↔ 9 grade usia (10–150 … ≥500 000 th); usia hanya terbaca **setelah** Origin didapat; Level Beast ≠ grade usia | IU |
| R-05 | §19 | Absorpsi pertama **1 hari in-game** (jam durasi tidak boleh pause saat Aura Repulsion); gagal → Origin hilang total, **cangkang Guanghuan tidak hancur** (prosa) & HP jatuh near-death; tanpa konsumsi Satiety wajib → gagal 100 % | IU (→ C-02, C-04) |
| R-06 | §19 | Aura Repulsion: kejadian acak (bisa 0, 1, banyak); bubble + approach circle; Perfect/Great/Good/Bad/Miss; lulus → inventaris aman, gagal → item acak dicuri; kesulitan naik per realm, **ekstrem di realm 8–9**; angka TBD | IU (prototipe) |
| R-07 | §16 | Anggaran SP: level 1 995 + Class 216 + Specialist EQP 216 (bersyarat, 7 keping) + Guanghuan Realm 210 = **2 637**; 6 SP/node; 133 node/path × 6 = 798 | IU |
| R-08 | §6, topologi | 6 path = 6 kelopak satu bunga; topologi **berbeda** per path; tier tersebar; transisi antar-path hanya lewat node transisi | PL (regenerasi tertunda; agent mati) |
| R-09 | §8–15 | 8 kelas (Reaper, Monk, Ghostneedle, Striker, Sword Demon, Breaker, Eclipse Sovereign, War Sovereign); Skill Tree per kelas (hanya kelas aktif tampil); 4 Ultimate di Lv 100/300/404/666; Advanced Class **tersembunyi** (Heavenly Demon/Sovereign; klu via achievement outline merah, siluet) | IU sebagian |
| R-10 | §26 | 7 slot (Weap, Top, Bottom, Headgear, Earrings, Accessories, Shoes); Specialist EQP mulai Lv 80+, 216 SP hanya bila **7/7** keping + senjata set sama; Potential 0–100 %; Anti-Lethal 20 % HP | PL (modul Equipment tak ada) |
| R-11 | §23–25 | Efek lingkungan ringan; air 3 lapis (Surface/Volume/Waterbed); damage normal merah-putih, critical hitam-marun, deadly putih+aura ungu; shake sesuai kekuatan; performa jadi prioritas pertama; pooling/culling/layer terpisah | IU sebagian |
| R-12 | §27 | Ekosistem PvE Lv 80+ berbeda kualitatif; peran ekologis; Territorial Leader; party/NPC rekrut; loot sulit di-grind | PL |
| R-13 | V3 | Opening O1–O5, MQ 01–12, cabang A/B, E1–E2, C1–C3; aturan transisi; dialog imersif didelegasikan | PL |

## F. Conflict & Open Questions Register

| ID | Konflik / celah | Bukti | Dampak | **Satu keputusan dibutuhkan** |
|---|---|---|---|---|
| C-01 | V3 *Development Notes*: "gunakan kembali desain, aset, referensi visual" ↔ owner 09:22: bangunan sekarang "tempelan jelek, ganti" | V3 (catatan pengembangan); T | Pendekatan aset bangunan | **Q-07**: konfirmasi — pakai *desain* sheet Kultivasi (hanok) tetapi digambar ulang agar menyatu (ubin, bayangan, skala), bukan potongan sprite mentah? (rekomendasi: ya) |
| C-02 | V15 §19 pseudo-kode "destroy the Guanghuan" ↔ prosa "cangkang tidak hancur" | V15 baris 515 vs 528 | Konsekuensi gagal absorpsi | Diikuti: **prosa** (cangkang tetap). Konfirmasi **Q-11** |
| C-03 | V15: urutan target "generated/randomized rather than a fixed chart"; posisi bubble acak ↔ owner: beatmap menyesuaikan lagu | V15 baris 542, 548; T 09:22 | Arsitektur ritme | **Q-06**: waktu note mengikuti lagu (beat/bass/melodi), **posisi** tetap acak berbenih, melodi panjang → jalur tahan; setuju? |
| C-04 | "1 hari in-game" tanpa konversi nyata (V15 baris 506); jam sim saat ini **1 hari = 30 menit nyata** — keputusan **Claude**, bukan owner | V15; `clock.js` | Durasi absorpsi, tenggat V3 | **Q-04**: tetapkan 1 hari in-game = ? menit nyata |
| C-05 | Audio game CRI butuh 12 channel; kontrak CI/native `kChannelCount = 6` | R (`cri_audio_jni.cpp`, guard workflow) | Mengubah kontrak CI | Disetujui di rencana (D-023); eksekusi menunggu |
| C-06 | Lisensi/provenans wallpaper & sheet: wallpaper lama bermasalah plagiat; wallpaper baru & sheet aset berasal dari owner, **lisensi tidak diverifikasi Claude** | T 14:23 | Hukum/rilis | Owner memastikan hak pakai aset yang ia kirim |
| C-07 | Fungsi "wajik besar" di HUD referensi tak didefinisikan | S | Desain HUD | Ditunda sampai HUD dikerjakan |
| C-08 | V15 menghapus "Spirit Beast", tapi nama monster dari sheet owner: Wooden Spirit, Spirit Boar, Fox Spirit, Spirit Serpent, `rig kind "spirit"` | repo/aset | Konsistensi istilah | **Q-08**: pertahankan nama kreasi owner atau ubah? |
| C-09 | V3 O4: tak bisa Lv 2 "sebelum Awakening" ↔ V15: tetap Lv 1 **sampai absorpsi** Slot 1 | V3:O4; V15 §17 | Gating level | Diikuti V15 (lebih spesifik); V3 MQ 09 konsisten |
| C-10 | Label versi: V15 file "v15"/isi "Version 13"; V3 judul "V3"/footer "V2" | berkas | Pelacakan versi | Dicatat; tak diubah |
| C-11 | V15 §26.5: rentang "20 level di bawah & 10 di atas" & arah acuan harus diselesaikan Claude | V15 baris 734 | Rumus drop | Delegasi ke Claude (rumus di SDD/PRD, TBD) |
| C-12 | Malam: "BGM lebih pelan/lambat" — CRI ADX belum diketahui mendukung time-stretch | D-067 | Teknis audio | **Q-05**: cukup volume+low-pass, atau trek malam terpisah? |
| C-14 | D-052: "jika lvl terlalu jauh, mob mudah ter-taunt ke player; **sebaliknya** jika lvl player terlalu tinggi → fear/debuff" — arah selisih pada kalimat pertama tidak jelas (mob jauh di atas? di bawah?) | T 09:22 | Aturan level-gap | **Q-12**: pada selisih besar, mob *yang lebih lemah* atau *yang lebih kuat* yang mudah ter-taunt? |
| C-15 | V15 §19: Satiety berkurang terus, tetapi **efek Satiety = 0 di luar absorpsi tidak didefinisikan** | V15 | HUD Satiety fungsional | **Q-13**: apa akibatnya Satiety 0 (mis. regen berhenti / HP turun pelan)? |
| C-16 | HUD referensi = kuning/hitam bersudut (D-035) ↔ menu utama baru = kertas washi/navy/merah (D-073); owner meminta menu dalam "cakep" tanpa menyebut gaya | T | Bahasa visual panel | **Q-14**: panel dalam game mengikuti HUD (kuning/hitam bersudut) atau kertas washi? (usulan: HUD+panel kuning/hitam; menu utama tetap washi) |
| C-13 | Perubahan oleh owner "banyak" tetapi hanya 6 pesan verbatim & ringkasan yang tersisa | audit | Kelengkapan | **Q-09**: ekspor/tempel riwayat chat |

### Pertanyaan terbuka — ringkas (pemblokir persetujuan paket ditandai ⛔)

| ID | Pertanyaan | Mengapa |
|---|---|---|
| ⛔ Q-09 | Bisa ekspor/tempel percakapan Claude lama (atau bagian kunci)? | Tanpa itu baseline tetap PARTIAL |
| ⛔ Q-10 | Konfirmasi urutan otoritas default (keputusan terbaru → spek terkonfirmasi → V15 → legacy)? | Framework §2 mensyaratkan |
| ⛔ Q-03 | Setujui gerbang renderer (Canvas 2D + benchmark di Tecno; WebGL hanya bila gagal)? | ADR-001 |
| Q-02 | Boleh saya **hapus/force-push** cabang remote `rpg/wip-v15` (memuat wallpaper lama di riwayat)? | Operasi destruktif, perlu izin |
| Q-01 | Tombol menu di kiri (dicerminkan) OK? | Pilihan desain saya |
| Q-04 | 1 hari in-game = berapa menit nyata? | C-04 |
| Q-05 | BGM malam: volume+filter atau trek terpisah? | C-12 |
| Q-06 | Ritme: waktu ikut lagu, posisi tetap acak, melodi panjang = jalur tahan? | C-03 |
| Q-07 | Bangunan: gambar ulang dari desain sheet Kultivasi? | C-01 |
| Q-08 | Nama monster "…Spirit" dipertahankan? | C-08 |
| Q-12 | Arah selisih level untuk taunt (C-14)? | PRD-MOB-007 |
| Q-13 | Efek Satiety 0 di luar absorpsi (C-15)? | PRD-HUD-003 |
| Q-14 | Bahasa visual panel dalam game (C-16)? | D-076 |
| Q-11 | Gagal absorpsi: cangkang Guanghuan **tetap** (prosa V15)? | C-02 |

## G. Usulan Claude (BUKAN keputusan owner)
Renderer bertahap (ADR-001); ambang level-gap ±5/±10 (PRD-MOB-006/007); radius visibilitas default; preset grafis Low/Med/High; tata letak tombol kiri; konversi waktu 30 menit/hari; benchmark in-app untuk Tecno. Semuanya `RQ`.

## H. Hitungan (Step 7)
Dihitung dari tabel di atas (bukan dari riwayat chat): **64 baris keputusan/perubahan `D-*`** (D-001…005, 010, 030–031, 042–078 berasal dari pesan verbatim `T`; D-006…009, 020–041 dari ringkasan/repo `S`/`R`), **13 aturan V15/V3 yang dipertahankan `R-*`**, **16 konflik/celah `C-*`**, **14 pertanyaan `Q-*`** (3 memblokir persetujuan: Q-03, Q-09, Q-10).
Jumlah sebenarnya di riwayat chat hampir pasti lebih besar (C-13). Angka ini tidak boleh dikutip sebagai "jumlah perubahan proyek".
