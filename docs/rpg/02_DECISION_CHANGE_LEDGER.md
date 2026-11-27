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

## D2. Pesan 23/11 → 27/11 (T/S) + penerimaan V17 & V19

> Catatan bukti: kutipan dalam tanda petik = kata asli owner (`T`). Butir tanpa kutipan dirangkum dari ringkasan sesi (`S`) — isi dipertahankan, bukan kutipan. Waktu WITA.

| ID | Waktu | Sistem | Instruksi owner | Aturan sekarang | Status |
|---|---|---|---|---|---|
| D-079 | 23/11 07:16 | HUD / Menu dalam | Owner menyerahkan set aset HUD (14 berkas) dan meminta menu dalam "cakep seperti gw buat main menu maupun ui hud, jgn generic" | Aset HUD dipasang (`public/game-art/hud/`); menu dalam harus bergaya tinta/washi/sakura, bukan generik | S · IU (HUD, headless) · PL (menu dalam) |
| D-080 | 23/11 12:51 | Pressure (visual) | Teks tempel: lapisan visual Pressure | Pressure dari **pemain** → hanya kanvas dunia; dari **musuh/NPC/Origin Beast** → dunia + plat HP/Qi + tombol skill + tombol serang (bukan quest/inventori/pengaturan/navigasi; minimap mengikuti desain yang ada); efek layar atmosferik, bukan aura karakter. Hook `combat.js pressure()/pressureReady()` | S · PL (P2, belum dikerjakan) |
| D-081 | 23/11 12:51 | Gerak | Teks tempel: analisis Target-Based Dash | **Analisis + daftar keputusan untuk disetujui lebih dulu; belum diimplementasi** (jarak, cooldown, biaya sumber daya, syarat, pembatasan gerak, integrasi hit-area, AGI/END, tanpa CDR/Recovery otomatis, target = mob + objek, validasi bersama Approach/Retreat/double-tap manual) | S · PL (P3) |
| D-082 | 23/11 12:51 | Audio | 2 WAV (`sound_pressure.wav`, `guanghuang_show_start_up.wav` = halo/crown Guanghuan tampil/menyala) + paket langkah kaki di `origin/rpg/wip-v15:…/sfx/footsteps` | Cue `pressure` & `guanghuan` di `game-audio.js`; langkah kaki per-permukaan (tile→surface→cue) dari subset kecil terkonversi; arsitektur CRI & offline dipertahankan; berkas asli tak diubah/diganti nama; senyap bila bank native tak ada | S · PL |
| D-083 | 23/11 12:58–13:03 | Menu / Skill | Menu dalam dikerjakan tepat setelah HUD; ikon skill sebagai visual (kosong bila tak ada skill) | Slot skill HUD kosong bila tak ada skill; ikon dari atlas | S · IU |
| D-084 | 23/11 17:58 → 24/11 10:05 | Ikon + mock menu | "Nah pkai, tpi bikin circle dulu semua. Pasang di tree skill book masing masing juga, atur aja kmu"; 24/11 04:45 → 10 mock (Hunting, Home Storage, Home Ledger, Build, Merchant Buy, Merchant Sell, Pause, Archive Bestiary, Archive Records, Class Change); 10:05 → 7 mock (Home House, Travel Map, Character Overview/Guanghuan/Realms/Class/Achievements). "khusus class icon gw ubah" | Ikon: atlas lingkaran 96 px (60 skill + 8 ikon kelas **placeholder** — owner akan menggantinya sendiri). **Bahasa visual panel = mock owner** → Q-14 terjawab (implisit); layar tanpa mock menyusul, sementara pakai basis bersama | T · IU (atlas, headless) · PL (reskin) |
| D-085 | 24/11 04:50 | HUD / Auto | "Fungsi auto di ui ada gw bikin, jgn bikin tombol baru, fungsikan dgn benar dgn ui" | Tag **AUTO** buatan owner = satu-satunya kontrol Auto (ketuk = toggle grind; tahan 550 ms = menu Automation; berkedip saat istirahat; redup saat manual). Tombol Auto/mode/quick-slot/DRAW buatan Claude dihapus dari HUD. `installAutomation`/`tickAuto`/`useItem` dipasang (sebelumnya tidak terpanggil) | T · IU (`hudauto.js`, headless) |
| D-086 | 23/11 18:05 | Proses | "Kirim juga kesini tiap ui menu, nanti gw buat kan, meridian web dll, sementara internal ui tetep kmu urus sesuai task sebelumnya" | Tangkapan layar 34 layar menu dikirim; menu internal tetap dikerjakan Claude; Meridian Web dst. mungkin dibuat owner | T · CC |
| D-087 | 24/11 04:45 | HUD / UI teks | "lnjut kerjakan ui text banyak yg penempatannya kacau atau terlalu dempet dll. Lnjut task yg belum cek semuanya yg terakhir dan yg blum" | Pass perapian teks HUD (day chip, nama, dompet, quest, plat mob) dengan pencocok teks (mengecil → floor → elipsis) diverifikasi di 360×640, 360×740, 390×844, 412×915; tombol "!" klaim quest menjadi tombol sungguhan | T · IU (headless) |
| D-088 | 24/11 10:05 | Proses / Dokumen | "di zip ada file pembaruan dan file baru, apa kmu bisa masukkan sendiri ke context container? Dan penyelarasan" | Zip dibuka sendiri (V17 + V6); V17 & V6 ditulis ke Project; V15/V16 = historis; Canon Index diperbarui | T · IU |
| D-089 | 24/11 10:05 | Proses / UI | "perhatikan dengan teliti isinya dan cari tau fungsi agar tau yg mana punya fungsi (serti scroll area, dll), dan yg sekedar dekorasi, dan yg disesuaikan, … agar text nya dan pointer, maupun gesture apapun berfungsi dengan benar cek dan tidak asal pasang seperti yg terjadi ke ui hud" | **Aturan pemasangan skin**: (1) peta fungsi per layar (fungsional / dekorasi / disesuaikan) **sebelum** dipasang → [12](12_UI_SKIN_FUNCTION_MAP.md); (2) setelah dipasang, uji teks (tak terpotong/dempet), pointer (dua-ketuk), gestur (scroll/geser) di 4 viewport | T · CC (aturan proses) |
| D-090 | 24/11 | Terminologi / Katalog | V17 + V6 diterima | **Origin Core** (inti eksistensial) → **Origin Persona** (menggantikan "Personal Origin"); **Origin Heart** = esensi dari Origin Beast (menggantikan "Origin dari Origin Beast"); Origin Devourer tetap teknik induk (Forced Extraction & Voluntary Surrender = metode); Guanghuan Absorption tetap proses terpisah. **Tidak ada perubahan mekanik** (rarity, mutasi, ekstraksi, absorpsi, progresi). Katalog nama Origin Persona = satu berkas V6 (108 entri; V6 tidak mengubah nama/ID/kategori); integrasi katalog & alur seleksi Awakening = tugas terpisah, **belum dikerjakan** | A (zip `f9036e59`) · CS (atas istilah V15) · PL (penyelarasan string game) |

| D-091 | 24/11 17:03 | Progresi | "Rule penting, harus mencapai exp cap dan lvl baru bisa awaken. Ini berlaku cap nya untuk yg lain jga" | **Level cap DAN bar EXP penuh (MAX EXP)** wajib untuk **Awakening dan setiap breakthrough realm**. V19 (dikirim bersamaan) menuliskannya untuk Slot 2–9: slot sebelumnya terisi + level cap realm + MAX EXP; Origin Heart hanya bahan absorpsi, tidak bisa melewati syarat; Lv cap dengan EXP < MAX = **tidak** membuka slot. Implementasi: `gateOf`/`canAbsorb`/`awaken` memeriksa EXP; EXP berhenti di MAX saat gerbang; breakthrough memakai EXP bank. Teks V18/V19 mengecualikan Slot 1 awal → **C-17 / Q-15** | T · CC (Slot 2–9, V19) · CF (Awakening) · PL (kode) |
| D-092 | 24/11 | Absorpsi gagal | V19 diterima (changelog v19) | Gagal absorpsi: ***candidate Guanghuan*** yang sedang diserap **hancur total**; **Origin Heart** terikat percobaan itu **hilang total**; **semua slot yang sudah selesai tetap utuh**; HP → near-death; tanpa Satiety wajib = gagal pasti; kegagalan mini-game interupsi tetap hanya soal pencurian inventaris. Menggantikan prosa V15/V17 "cangkang tidak hancur" → **C-02 selesai, Q-11 ditutup**. "Candidate Guanghuan" = Guanghuan untuk slot yang sedang tersedia, bukan slot yang sudah selesai | A (V19) · CS (atas V15/V17 §19) · PL (string & kode game) |
| D-093 | 25/11 03:46 | Proses / Dokumen | "File v19 untuk context container masukkan Dan perbarui yg lain mengikuti itu context file" | V19 ditulis ke Project (`claude/V19_Merzkava_Origin_Guanghuan.html`); V17 = historis; Canon Index, Ledger, Source Audit, Owner Summary, GDD, PRD, QA, Handoff diselaraskan dengan V19 | T · IU |
| D-094 | 24/11 17:03 | HUD / Menu | Zip HUD final (13 layer 1882×3342 + satu sampel cara memasang akurat) + 8 mock (Quests, Bag grid & list, Skills list & class tree, Meridians web & final stats, Character-Origin): "ui yg ada double itu adalah beda tipe sort nya ada list dan grid/table" | HUD final = sumber aset; posisi = bbox/2 (u=px/2) pada kanvas bersama; layar ganda = **mode tampilan berbeda** (daftar vs grid/tabel) → toggle tampilan, bukan duplikasi. Menu dipasang menurut aturan D-089 | A · T · IU (HUD) · PL (menu) |
| D-095 | 24/11 17:05 | HUD / Teks | "Saat mengatur text live ikutin panduan text sample karena itulah tempatnya berada seharisnya" | Teks hidup (nama, Day/jam, level, HP/Qi/Sat, quest) ditaruh di koordinat teks pada sampel owner; tambalan hanya bila nilai ≠ sampel | T · PL |
| D-096 | 24/11 17:10 | Proses | "Semua sudah diputuskan cek sesi ini" | Keputusan Dash/Pressure/ATK **dianggap sudah diputuskan** (tidak lagi menunggu persetujuan): implementasi dengan **default tunable yang didokumentasikan** (RQ) — mengganti status "menunggu persetujuan" pada D-081 | T · CC |
| D-097 | 24/11 22:00 | HUD | `hud_ui_final_revision.zip`: "tadi gw cek pembersihan ui kmu merusak hud, ini gw kasih yg tinggal di pakai, penggunaannya ada di tiap nama file" | Pembersihan gambar oleh Claude **dibatalkan**; file revisi owner (nama, level 1–666 fleksibel, tab Quest/Stats/Log, slot skill + ATK, dst.) dipakai **apa adanya** (hanya crop + bintik dither); lencana level boleh melebar mengikuti angka | A · T · IU |
| D-098 | 24/11 22:00 | Proses | "cek isi convo … urus berdasarkan timestamp … memory sudah aktif masukkan semua … buat alur kerja dan perbarui ingatan … riset game mmorpg 2d pixel (Korea/wuxia/Vietnam/Thailand) … pasang semua hud dan seluruh ui menu … ui punya smooth animasi saat klik/scroll" | Dikerjakan bertahap: alur kerja + ringkasan keputusan di dokumen Project (**rute tulis memori tidak tersedia di sesi ini** → dilaporkan); riset sebagai usulan `RQ` (bukan canon); semua mock menu dipasang; animasi halus pada buka/tutup/klik/scroll | T · PL |
| D-099 | 25/11 03:41 | Proses | "Lnjut" | Lanjutkan pemasangan HUD dari file revisi owner | T |
| D-100 | 25/11 13:40 | HUD | Zip clean-UI: name plate bersih, minimap bersih (lubang transparan), canvas DI BAWAH art; prioritas layer konsumsi: 3 plate label > 2 ikon item > 1 dasar; lingkaran/penghubung atas = toggle konsumsi | Dipasang apa adanya; layer mengikuti prioritas owner (sibling DOM lebih akhir = lebih atas). Plate XY hanya menampilkan koordinat `X:14 Y:23` (terbaca di lebar 360 px); rentang level / "Safe area" pindah ke tooltip plate dan banner area | T · IU |
| D-101 | 25/11 13:40–13:42 | Combat | Tiga dash (maju, mundur, double-tap "+") satu validasi; "Behavior dash dan pressure sudah pernah gw jelaskan secara detail sebelumnya, cek" | `grind.dash(kind, dest)`: cooldown 3 s, Qi 6, HP > 8 %, jarak ≤ 360, jalur walkable, tween 0,16 s; target = tujuan → target hunting → mob terdekat → NPC/objek terakhir (20 s); `hitR` = kait hit area (0 sampai ada); tidak ada kontrol "+" di art → "+" = double-tap pada dunia; tanpa efek AGI/END/CDR | T · CC · RQ |
| D-102 | 25/11 13:40 | Combat | Pressure: efek layar atmosferik (bukan aura); pemancar pemain → hanya visual dunia; pemancar NPC/beast/musuh → dunia + plate HP/Qi + tombol skill + ATK; target tunggal di desa/kota; debuff Defense otomatis pada target lebih lemah | Dipasang (`pressure.js`): nada dingin/gelap + vignette menutup + gelombang tekanan + goresan jatuh pada canvas dunia; kelas `.prs-foe` hanya pada plate HP/Qi + cluster skill/ATK; quest, minimap, dock, AUTO, konsumsi, Dash tidak tersentuh. Lapangan: semua monster ≤ 340 px, debuff Defense +15 % damage diterima (6 s + selisih level/2); desa/kota: SATU NPC terpilih, syarat level ≥ NPC, power Origin ≥ NPC, kontrol = 20 % Qi, butuh data `pressure: { lv, power }` pada NPC (belum ada → NPC tidak bereaksi); musuh → pemain: selisih ≥ 4 level (sub boss: setara; boss: dari −2), 50 % saat duel mulai, 24 s antar, 4,2 s, Defense pemain −20 %. Istilah: GDD §2 melarang "Pressure" (istilah V13) tetapi art dan paste owner memakainya → **teks pemain memakai "Pressure"**, "Origin Surge" dihapus; GDD §2 perlu diselaraskan | T · CC · RQ |
| D-103 | 25/11 19:30, 19:37 | Kelas | Tambah **Saviour Scriptor** di UI class BARU (bukan yang lama); list bisa di-scroll; "reaper sekarang hanya pengguna double edge sword, sedangkan grimoire utk Saviour scriptor" | 9 kelas (R-09/GDD: 8 → 9). Class Change dibangun ulang (skin teal/washi, satu plate per kelas, badge ACTIVE/OWNED/Lv 9, SWITCH 2 xc / BEGIN 8 xc, pointer dua-sentuh); ilustrasi kelas dipotong dari plate owner (`ill_<id>.webp`, plate lama `scriptor.webp` dihapus); buku skill Scriptor KOSONG (tidak mengarang skill) | T |
| D-104 | 26/11 00:41 | Proses | Addendum NPC Broker & Paid Market Analysis → masukkan ke file V20 owner, simpan sebagai acuan, integrasikan; "selalu perbarui status table nya sesuai progress" | Tercatat di V20 (28.2-I, MKT-17/MKT-18 tetap △, BLD-03 cross-link); V20 diperbarui tiap sesi (§4.1) dan disalin ke `docs/rpg/13_V20_DEV_TRACKER.md` + Project | T |
| D-105 | 27/11 12:59 | Combat | "Semua mob punya varian red hit area yg jadi visual hint kemana arah serangan muncul, dgn wave timer. Visual didalamnya seperti rpg lain" | `telegraph.js`: zona merah di tanah + gelombang yang mengisi dari tengah ke tepi; varian per jenis rig (slime = lingkaran di sekitarnya, critter = lingkaran kecil di depan, beast = kipas ±110° ke pemain, spirit = hantaman di posisi pemain, golem = lingkaran besar); sub boss ×1,15 / boss ×1,35; wind-up 0,75 / 0,95 / 1,15 s (siklus serangan tetap, DPS sama); serangan hanya kena bila pemain masih di dalam zona saat gelombang penuh, selain itu "Dodged". Hit area badan (`hitR`, dipakai Dash) tetap kait masa depan. Pemetaan varian-per-jenis dan waktu wind-up = default saya (`RQ`) | T · CC · RQ |
| D-106 | 27/11 | Combat | (usulan Claude) Konsumsi otomatis hanya jalan saat AUTO hunting | Sesuai teks menu Automation ("while AUTO is hunting") dan kode lama; dites headless (master OFF = tidak pakai, ON = pakai). Minta konfirmasi bila harus berjalan di luar hunting | CC · RQ |
| D-107 | 28/11 07:31 | Combat | "Circle circle yang ada di layar pressure bisa bikin mendatar di ground juga gk" | Lingkaran gelombang Pressure juga dibuat mendatar di tanah: cincin elips (rasio tanah 0,7) + bercak lantai gelap dari kaki pemancar, di lapisan dunia di bawah sprite. **Revisi 28/11 07:34 ("mendatar bukan nambah tapi ubah, satunya juga yg pressure dari mob"):** lingkaran bulat di layar DIHAPUS (diganti, bukan ditambah) untuk Pressure pemain DAN Pressure dari mob; cincin tanah jadi satu-satunya gelombang (lebih tegas: alpha 0,8, tebal 4-18 px), merah untuk mob. Hanya kanvas dunia → Pressure pemain tetap tidak menyentuh HUD | T · CC |

## E. Aturan V15 yang **dipertahankan** (CR) — ringkas; kolom "V15" = nomor bagian sumber awal. Sejak 24/11 teks otoritatif = **V19** (V17: hanya istilah — D-090; V18/V19: syarat MAX EXP + kegagalan absorpsi — D-091/092)

| ID | V15 | Aturan (angka persis) | Status impl. |
|---|---|---|---|
| R-01 | §17–18 | Lv 1 pra-awakening (tanpa slot); awakening sekali; Slot 1 terbuka setelah awakening; Lv tetap 1 sampai absorpsi pertama; **Initiate Lv 2–74**, Adept 75–148, Elder 149–222, Monarch 223–296, King 297–370, Ancestor 371–444, Emperor 445–518, Sovereign 519–592, Primordial 593–666; slot 2–9 terbuka di Lv 74/148/222/296/370/444/518/592 **hanya bila slot sebelumnya terisi DAN level cap tercapai DAN EXP = MAX** (V18/V19, D-091) | IU |
| R-02 | §18 | Roll 1–100: Common 1–30, Uncommon 31–57, Rare 58–77, Epic 78–89, Legendary 90–97, Myth 98–100; mutasi dasar 10% (risiko, bukan jaminan); rarity ≠ kualitas bawaan | IU |
| R-03 | §22 | Independent 3 Xuan Gold 76 Xuan Silver / Imperial Public Subsidized 10 Xuan Silver; Proof Token sudah termasuk; rute bayar tak mengubah odds; Akademi **tak** berperan | IU |
| R-04 | §19 | Origin Devourer (Forced Extraction / Voluntary Surrender) wajib; ≠ Absorpsi; 9 Origin Part ↔ 9 grade usia (10–150 … ≥500 000 th); usia hanya terbaca **setelah** Origin didapat; Level Beast ≠ grade usia | IU |
| R-05 | §19 | Absorpsi pertama **1 hari in-game** (jam durasi tidak boleh pause saat Aura Repulsion); gagal → **candidate Guanghuan hancur + Origin Heart hilang total; slot selesai utuh** (V19, D-092) & HP jatuh near-death; tanpa konsumsi Satiety wajib → gagal 100 % | IU (→ C-04; C-02 selesai oleh V19) |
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
| C-02 | ~~V15/V17 §19 pseudo-kode "destroy the Guanghuan" ↔ prosa "cangkang tidak hancur"~~ → **SELESAI oleh V19**: yang hancur = *candidate Guanghuan* yang sedang diserap; slot selesai utuh; Origin Heart hilang (D-092) | V19 §19–20; changelog v19 | Konsekuensi gagal absorpsi | Tidak ada keputusan tersisa; string/kode game diselaraskan (BL-097) |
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
| C-17 | **Awakening vs syarat MAX EXP.** Owner 24/11: "harus mencapai exp cap dan lvl baru bisa awaken … berlaku untuk yg lain juga" ↔ changelog V18 (dalam V19): "MAX EXP berlaku untuk breakthrough realm berikutnya, **bukan** unlock Slot 1 awal" | T 24/11 17:03; V19 changelog v18 | Gerbang Awakening / Slot 1 | **Q-15**: Awakening (dan Slot 1) juga wajib level cap + EXP MAX? **Sementara diikuti: kata owner terbaru (ya)**; dapat dibalik dengan satu flag (`REQUIRE_MAX_EXP_AWAKEN`) |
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
| ~~Q-14~~ | ~~Bahasa visual panel dalam game (C-16)?~~ **TERJAWAB implisit** oleh 17 mock owner (D-084): panel tinta teal + kartu washi krem; owner boleh membatalkan | D-076, D-084 |
| ~~Q-11~~ | ~~Gagal absorpsi: cangkang tetap?~~ **TERJAWAB oleh V19**: candidate Guanghuan hancur, slot selesai utuh | D-092 |
| Q-15 | Awakening / Slot 1 awal juga wajib level cap + EXP MAX (C-17)? Sementara: **ya** (kata owner terbaru) | C-17 |
| Q-16 | Konsumsi otomatis hanya saat AUTO hunting (sekarang) atau selalu aktif? | D-106 |
| Q-17 | Rating Pressure per NPC (`lv`, `power`) dan kait quest tersembunyi / sparring: siapa NPC-nya? (tidak ada NPC yang punya data, jadi NPC belum bereaksi) | D-102 |
| Q-18 | Judul quest panjang di plate HUD yang sempit ("Gather Thistle…"): judul pendek khusus HUD atau dua baris? | V20-UI-01 |
| Q-19 | File `sound_pressure.wav` dan `guanghuang_show_start_up.wav` belum ada di repo — masukkan ke bank ADX; nama cue `sound_pressure` / `guanghuang_show_start_up` sudah dipasang | D-102 |
| Q-20 | Varian red hit area per jenis mob dan waktu wind-up (0,75 / 0,95 / 1,15 s) sesuai selera? | D-105 |

## G. Usulan Claude (BUKAN keputusan owner)
Renderer bertahap (ADR-001); ambang level-gap ±5/±10 (PRD-MOB-006/007); radius visibilitas default; preset grafis Low/Med/High; tata letak tombol kiri; konversi waktu 30 menit/hari; benchmark in-app untuk Tecno. Semuanya `RQ`.

## H. Hitungan (Step 7)
Dihitung dari tabel di atas (bukan dari riwayat chat): **93 baris keputusan/perubahan `D-*`** (D-001…005, 010, 030–031, 042–078 berasal dari pesan verbatim `T`; D-079…107 dari pesan 23/11–28/11 + penerimaan V17/V19 (campuran `T`/`S`/`A`); D-006…009, 020–041 dari ringkasan/repo `S`/`R`), **13 aturan V15/V3 yang dipertahankan `R-*`**, **17 konflik/celah `C-*`** (C-02 selesai oleh V19), **20 pertanyaan `Q-*`** (Q-11 terjawab oleh V19, Q-14 terjawab implisit; 3 memblokir persetujuan: Q-03, Q-09, Q-10).
Jumlah sebenarnya di riwayat chat hampir pasti lebih besar (C-13). Angka ini tidak boleh dikutip sebagai "jumlah perubahan proyek".
