# 10 — Risk & Issue Register · Changelog · Session Handoff

## A. Risk & Issue Register
Skala: P (kemungkinan) / D (dampak) = Rendah · Sedang · Tinggi. Status: OPEN · MITIGATED · ISSUE (sudah terjadi).
| ID | Risiko / isu | P | D | Mitigasi | Pemilik | Status |
|---|---|---|---|---|---|---|
| RK-01 | **Performa di Tecno Spark Go 1 tidak pernah diukur**; efek air/cahaya/bayangan/bokeh bisa melewati 22 ms | T | T | Preset kualitas, benchmark in-app (BL-003), efek bisa dimatikan, gerbang ADR-001 | Claude + owner (perangkat) | OPEN |
| RK-02 | Pengujian hanya headless Chromium (render software), bukan WebView Android | T | S | Semua hasil diberi label `B`; klaim perangkat dilarang tanpa log owner | Claude | OPEN |
| RK-03 | **Riwayat chat belum diaudit** (hanya 6 pesan verbatim + ringkasan) → keputusan lama bisa terlewat | T | T | Q-09; baseline berlabel PARTIAL; tidak mengarang riwayat | Owner | OPEN ⛔ |
| RK-04 | Wallpaper yang ditarik karena lisensi masih ada di riwayat remote `rpg/wip-v15` (komit `777611e`) | S | T | Q-02 (izin hapus/force-push); ADR-005; jangan push apa pun ke `claude-today2` sebelum riwayat bersih | Owner + Claude | ISSUE |
| RK-05 | **`hud.js` rusak di tengah suntingan** (WIP tak ter-commit) → game tak boot bila ikut ter-commit | T (bila ceroboh) | T | BL-002 pertama; jangan commit HUD WIP apa adanya | Claude | ISSUE |
| RK-06 | Kuota Free plan ketat → sesi terpotong di tengah tugas (sudah terjadi berkali-kali) | T | S | Pekerjaan per-milestone kecil, commit sering, handoff tiap sesi, tanpa sub-agent (D-006) | Claude | OPEN |
| RK-07 | CRI ADX tak dapat diuji lokal (tanpa SDK/NDK); naik 6→12 channel mengubah kontrak CI/native | S | T | ADR-002; fallback senyap; verifikasi hanya via CI + perangkat; **BLOCKED** | Claude + owner | OPEN |
| RK-08 | Bahasa visual ganda (kertas washi di menu utama vs kuning/hitam di HUD) → UI tak konsisten | S | S | Q-14; token CSS (ADR-003) memudahkan ganti | Owner | OPEN |
| RK-09 | Asisten aset: bangunan/NPC dibuat ulang dari sheet bisa tampak "tempelan" lagi | S | S | Persetujuan owner per kelompok aset (BL-041); mockup sebelum massal | Claude + owner | OPEN |
| RK-10 | Skala sim (1 hari = 30 menit) asumsi saya, bukan keputusan | S | S | Q-04; konstanta tunggal agar mudah diubah | Owner | OPEN |
| RK-11 | Save lama tak kompatibel saat sistem V15/Equipment/Lv80+ ditambahkan | S | T | BL-063 versi save + migrasi, uji sebelum merge | Claude | OPEN |
| RK-12 | Dokumen terduplikasi dengan V15/V3 → menyimpang | S | S | Canon Index menunjuk sumber otoritatif; tidak menyalin teks V15 | Claude | MITIGATED |
| RK-13 | Aset berlisensi pihak ketiga (font CJK untuk ikon kanji) tanpa notice | S | S | Tambah notice OFL ke `docs/legal/THIRD_PARTY_NOTICES.md` (BL-011) | Claude | OPEN |
| RK-14 | Rilis APK tak sengaja (handoff melarang build/publish tanpa izin) | R | T | BL-093 DEFERRED; tidak menyentuh workflow CI | Claude | MITIGATED |

## B. Changelog (cabang `rpg/base-cleanup`; belum ada rilis; **semua hasil uji = headless saja**)
| Komit | Isi | Status verifikasi |
|---|---|---|
| `8b5d0f4` | Game dibangun ulang sebagai RPG mandiri di basis rilis #429 (`4aa649d`) | Smoke headless |
| `777611e` | Istilah V15 (Origin/Guanghuan/Origin Devourer), wallpaper baru (kemudian **ditarik** karena lisensi) | Smoke headless; wallpaper ditarik |
| `b77eade` | Wallpaper animasi baru dari owner; tombol dipindah kiri & dicerminkan | Headless; **tata letak diganti** komit berikut |
| `71c05ec` | Menu utama memakai bingkai kertas owner: wallpaper di jendela, plat tombol jadi target sentuh DOM, pointer 2-ketuk, caption developer di plat kanan-bawah | TR-02/03/04/07 PASS (headless) |
| *(belum di-commit)* | Air berlapis (`art/water.js` + hook `animate.js`/`world.js`/`zones.js`) | TR-06 visual saja |
| *(belum di-commit, RUSAK)* | HUD WIP (`hud.js`, `icons.js`, `skillui.js`, `art/glyphs.js`) | **Tidak boleh di-commit** sampai BL-002 |
| *(belum di-commit)* | Paket dokumen `docs/rpg/00…10` | Tinjauan owner |
Remote `claude-today2` = `80cbef8` (tidak disentuh). Tidak ada APK yang dibuat.

## C. Session Handoff (format Framework §7)
- **Date / session:** 22 Nov 2026 (Asia/Makassar) · sesi `01NZCKXZubUNSyH4TPRo1FHJ` (dilanjutkan setelah kompaksi).
- **Build or document version:** kode = `rpg/base-cleanup` @ `71c05ec` (+ WIP tak ter-commit); dokumen = paket `docs/rpg` v0.1 DRAFT. Basis rilis: #429 (`4aa649d`).
- **Task:** (1) Rekonstruksi dokumentasi (Brief + Framework) → persetujuan owner; (2) permintaan eksplisit 22/11 19:28: HUD in-game + reskin menu dalam.
- **Status:** (1) **AWAITING APPROVAL** — paket tertulis, belum ditinjau owner. (2) HUD **READY** (WIP rusak), reskin menu dalam **READY** (belum dimulai), menu utama **DONE — NOT FULLY VERIFIED** (headless).
- **Completed:** audit sumber & baseline PARTIAL; Ledger (63 D, 13 R, 16 C, 14 Q); Canon Index; GDD; PRD; SDD; ADR-001…007; SDP+Backlog; QA Plan; Risk/Changelog/Handoff; menu utama berbingkai; wallpaper animasi baru; caption developer.
- **Files created or changed:** `docs/rpg/00…10` (baru, belum ter-commit); `review-apk/web/src/game/index.js`, `game.css`, `public/game-art/menu/{bg,frame,logo}.webp` (ter-commit `71c05ec`); WIP air & HUD (lihat Changelog).
- **Tests run and results:** TR-01…TR-08 di [09](09_QA_TEST_PLAN.md). Ringkas: render menu 2 viewport PASS, animasi WebP PASS, pointer 2-ketuk menu utama PASS, caption muat PASS — semuanya **Chromium headless**. Perangkat Android / APK / CI: **NOT TESTED**.
- **Known issues / untested items:** `hud.js` rusak (WIP); air belum di-commit; dialog 2-ketuk tak diuji ulang; **tak ada uji performa perangkat**; tak ada uji CRI; HUD/EXP/Satiety belum ada; riwayat chat belum diaudit.
- **Decisions made (oleh owner, dicatat di Ledger):** D-072…077 (wallpaper baru 14:23; bingkai menu & reskin menu dalam 19:28; caption developer 19:29). Usulan Claude **bukan** keputusan (Ledger §G).
- **Owner decisions still needed:** ⛔ Q-09 (ekspor riwayat chat), ⛔ Q-10 (urutan otoritas), ⛔ Q-03 (gerbang renderer); Q-02 (izin hapus remote `rpg/wip-v15`); Q-14 (bahasa visual panel); lalu Q-04/05/06/07/08/11/12/13. Q-01 **tidak relevan lagi** (tata letak cermin diganti bingkai owner).
- **Exact next action:** BL-002 → perbaiki `hud.js`/`api.frame`, buat `hud.css`, pastikan game boot tanpa error di 5 viewport; lanjut BL-010 (HUD sesuai referensi owner: HP/Qi + Satiety di bawah Qi, EXP tipis di bawah layar, slot skill dengan ikon unik, frame slot kosong, cahaya auto); lalu BL-017/018 (reskin Bag, Skill, Karakter, Equipment, Quest, Opsi, Archive, **Node/Meridian Web**). Commit air terpisah (BL-001). **Jangan** build/publish APK tanpa izin eksplisit.
