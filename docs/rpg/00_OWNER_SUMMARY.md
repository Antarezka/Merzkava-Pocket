# 00 — Ringkasan untuk Owner (Bahasa Indonesia) · Paket Dokumentasi Merzkava v0.1 DRAFT

**Status paket: MENUNGGU PERSETUJUAN OWNER.** Baseline berlabel **PARTIAL — CHAT HISTORY NOT YET AUDITED**: yang saya audit hanya apa yang benar-benar dapat saya akses (lihat [01](01_SOURCE_AUDIT_AND_BASELINE.md)): V15, V3, Framework, Brief, repo `Merzkava-Pocket`, 116 lampiran, 6 pesan verbatim 21–22 Nov, dan ringkasan sesi. Riwayat chat lama **tidak** tersedia → tidak saya karang.

## Isi paket
| # | Berkas | Isi |
|---|---|---|
| 01 | Source Audit & Baseline | sumber, kronologi, kondisi kode saat ini, tes yang benar-benar jalan |
| 02 | Decision & Change Ledger | 63 keputusan, 13 aturan V15/V3 dipertahankan, 16 konflik, 14 pertanyaan |
| 03 | Canon Index | peta sumber otoritatif |
| 04 | GDD · 05 PRD (ID bisa diuji) · 06 SDD (evaluasi renderer, ritme) · 07 ADR |
| 08 | SDP + Roadmap + Backlog terpadu (tugas terpotong didahulukan) |
| 09 | QA Test Plan + laporan uji jujur |
| 10 | Risk Register, Changelog, Session Handoff |

## Yang perlu jawaban kamu (singkat)
- ⛔ **Q-09** — bisa tempel/ekspor chat lama (bagian kuncinya saja cukup)? Tanpa itu baseline tetap PARTIAL.
- ⛔ **Q-10** — urutan otoritas: keputusan terbaru → spek terkonfirmasi → V15 → legacy. Setuju?
- ⛔ **Q-03** — renderer: Canvas 2D bertingkat + benchmark di Tecno; WebGL hanya bila p95 > 22 ms. Setuju?
- **Q-02** — izinkan saya hapus/force-push cabang remote `rpg/wip-v15` (masih memuat wallpaper lama di riwayatnya)?
- **Q-14** — panel dalam game: kuning/hitam bersudut seperti HUD (usul saya) atau kertas seperti menu utama?
- Lainnya (Q-04 durasi hari, Q-05 BGM malam, Q-06 ritme, Q-07 bangunan, Q-08 nama "Spirit", Q-11/12/13) ada di Ledger §F; tidak memblokir HUD.

## Yang sudah dikerjakan di luar gerbang (karena kamu minta eksplisit)
Wallpaper animasi baru (14:23), bingkai menu utama (19:28), caption developer (19:29), dan sekarang **HUD + reskin menu dalam** (pesan 02:16). Semua dicatat sebagai pengecualian (D-072…077). **Semua uji = headless Chromium; belum ada uji perangkat, tidak ada APK.**
