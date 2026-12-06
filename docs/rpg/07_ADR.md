# 07 — Architecture Decision Records (ADR)

Status: `PROPOSED` = rekomendasi Claude menunggu owner · `ACCEPTED` = disetujui owner · `IMPLEMENTED` = ada di kode (tidak otomatis = disetujui/diverifikasi). Format: konteks · opsi · keputusan · alasan/akibat · terkait.

## ADR-001 — Renderer: Canvas 2D bertingkat dengan gerbang benchmark — **PROPOSED** (Q-03)
- **Konteks:** offline Android WebView; acuan Tecno Spark Go 1 (Mali-G57 MP1, Android Go, 4 GB); fitur V15 §23–25 + permintaan 22/11 (siang-malam, cahaya/bayangan, air, bokeh, awan).
- **Opsi:** A Canvas 2D · B WebGL kustom · C PixiJS · D engine native (lihat [SDD §3](06_SDD.md)).
- **Keputusan:** A di belakang antarmuka `Renderer`; preset kualitas; benchmark in-app; **beralih ke B hanya bila** p95 > 22 ms (Medium, adegan stres baku) di Tecno.
- **Alasan:** tak ada pengukuran perangkat; B mahal; fitur dirancang ringan. **Akibat:** efek berat diberi opsi mati; risiko perlu penulisan ulang renderer bila gerbang gagal (dimitigasi antarmuka).
- **Terkait:** PRD-PLT-001…006, D-010.

## ADR-002 — Audio game: CRI ADX 12 channel, jalur `criGame*` — **PROPOSED**
- **Konteks:** D-023 (CRIWARE ADX, terpisah dari audio Pocket); guard CI melarang audio WebView; kontrak native 6 channel.
- **Keputusan:** naikkan ke 12 channel; perluas bridge `criGame*`; direktur JS dengan pause saat suspended.
- **Akibat:** mengubah kontrak CI/native (C-05) · tak bisa diuji lokal (tanpa SDK/NDK) → verifikasi hanya lewat CI+perangkat; fallback senyap (tanpa audio WebView).
- **Terkait:** PRD-AUD-001/002, D-021/023.

## ADR-003 — Reskin UI lewat token tema + kelas yang ada — **PROPOSED** (Q-14)
- **Konteks:** D-035/076: HUD baru + semua menu dalam harus "cakep" (Bag, Skill, Node/Meridian Web, dll.).
- **Opsi:** (1) tulis ulang tiap panel · (2) **token CSS + komponen bersama, logika panel tetap** · (3) pustaka UI.
- **Keputusan:** opsi 2. **Alasan:** hemat kuota, risiko regresi kecil, konsisten. **Akibat:** bahasa visual harus diputuskan lebih dulu (Q-14): HUD kuning/hitam bersudut vs kertas washi (menu utama).
- **Terkait:** PRD-HUD, PRD-UI, D-076.

## ADR-004 — Beatmap Aura Repulsion: analisis offline + jam audio — **PROPOSED** (Q-06)
- **Konteks:** D-068; V15 "target acak, bukan bagan tetap" ↔ owner minta sinkron lagu (C-03).
- **Keputusan:** chart dihasilkan **offline** dari analisis (beat/bass/melodi), disimpan ber-versi (JSON v2); **posisi** tetap acak berbenih; melodi bersambung → hold/slider; jam acuan = audio CRI.
- **Akibat:** pipeline analisis jadi bagian dev-tools; kunci "realm 1–9" di `beats.json` v1 diganti istilah Guanghuan Realm.
- **Terkait:** PRD-RHY-001…005.

## ADR-005 — Strategi cabang & riwayat git — **PROPOSED**
- **Konteks:** basis #429 di `rpg/base-cleanup`; `claude-today2` berbasis lama; riwayat memuat wallpaper yang ditarik (C-06).
- **Keputusan:** sebelum push apa pun ke `claude-today2`: (a) istilah V15 bersih, (b) riwayat tanpa aset bermasalah (squash/rebase cabang lokal), (c) `merge -s ours origin/claude-today2` lalu fast-forward.
- **Akibat:** cabang remote `rpg/wip-v15` (komit `777611e`) memuat wallpaper lama → perlu hapus/force-push **dengan izin owner** (Q-02).

## ADR-006 — Skala waktu sim — **PENDING** (Q-04)
Kini 1 hari = 30 menit nyata (asumsi Claude, bukan keputusan owner). Mempengaruhi durasi absorpsi 1 hari (V15), tenggat V3 MQ 03, siklus siang-malam. Tetapkan sebelum membangun siklus hari.

## ADR-007 — Menu utama: bingkai gambar + target sentuh DOM — **IMPLEMENTED (b. komit `71c05ec`)**
- **Konteks:** D-073/074: owner menyerahkan bingkai PNG (plat tombol baked).
- **Keputusan:** wallpaper animasi di belakang jendela bingkai; `<button>` transparan di atas plat; pointer 2-ketuk; label hidup di plat kanan-bawah; teks lama plat dihapus dari gambar (inpainting).
- **Akibat:** label tombol **tidak** bisa dilokalisasi tanpa mengganti gambar; kotak sentuh diukur dari gambar (jika gambar diganti, ukur ulang). **Status uji:** headless saja.

## ADR-008 — Teknologi render lanjutan: Canvas 2D sekarang, WebGL2 bertahap, Rust/WASM ditunda — **PROPOSED** (gerbang perangkat, D-146)
- **Konteks:** target 60 FPS (16,67 ms) selama seluruh survival 40-60 mob lalu 300 mob di acuan Galaxy A51 (~412x915 CSS px, DPR 2,625). Pengukuran headless (relatif saja): simulasi 0,5-1,9 ms vs gambar ~18-19 ms pada 300 mob; biaya ada di raster (drawImage berputar / berskala keluar dari blit sejajar Skia, 4-6x lebih mahal), bukan di JS.
- **Opsi:** A Canvas 2D dioptimalkan (prescale, blit 1:1 integer, batch bayangan / strip) · B WebGL2 (satu atlas, quad ber-instance, pass digabung dalam shader, air flow-map) · C Rust/WASM untuk simulasi · D UI di WebGL.
- **Keputusan:** A tetap jalur utama. B dipilih sebagai kandidat; dipasang **hanya bila** spike `glspike.js` di A51 mengalahkan A (frameMs p99 dan fpsEquiv pada n = 300 dan 600) dan pemulihan context-loss serta batas tekstur/atlas teruji; fallback A wajib tetap ada. C ditunda: ambang pemicu = simulasi p99 > ~4 ms pada kerumunan target atau ribuan entitas. D ditolak: UI tetap HTML/CSS/JS.
- **Akibat untuk air (ADR-009):** frame air disimpan sebagai atlas sehingga bisa dibatch di Canvas 2D (blit 1:1) maupun WebGL2 tanpa menggambar ulang aset.
- **Status uji:** spike belum pernah dijalankan; tidak ada klaim A51.

## ADR-009 — Pengganti renderer air: frame PixelLab, gerbang kecocokan, lalu stress test — **PROPOSED** (D-144)
- **Konteks:** renderer air lama (bake `art/water.js` + `animate.drawWater`) dihapus total atas perintah owner (`a75f69e`); `art/liquid.js` mengisi sementara dengan satu path datar.
- **Keputusan:** frame air dibuat dengan alat PixelLab gratis dari target referensi (V20 6.11.1-6.11.2): sungai (arus mengikuti tikungan), pond / kolam tepi batu, cincin riak, busa garis air, kilau, wake, air terjun + plunge pool. Dimuat sebagai atlas, digambar lewat `art/liquid.js` (satu-satunya titik masuk). Gerbang berurutan: kecocokan render vs referensi → stress test 60/300 mob + pilihan batching/WebGL (ADR-008) → remapping area dengan lantai ukuran §19 → penerapan.
- **Batas V19 §23/§25:** tanpa simulasi fluida; tiga lapisan (permukaan / volume / dasar) tetap terpisah; degradasi halus.
- **Status:** langkah pembuatan frame **terblokir** (PixelLab MCP 401, Q-43).

