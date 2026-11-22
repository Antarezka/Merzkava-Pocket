# 03 — Current Master Specification / Canon Index

**Status:** DRAFT untuk persetujuan owner · `PARTIAL — CHAT HISTORY NOT YET AUDITED` · Ini **indeks**, bukan salinan. Teks otoritatif tetap di V15 / V3; keputusan belakangan di [Ledger](02_DECISION_CHANGE_LEDGER.md).
Aturan baca: *keputusan owner terbaru → Ledger → V15 (sistem) / V3 (cerita) → kode (bukti implementasi saja).*

| Sistem | Aturan berlaku (ringkas) | Sumber kebenaran | Digantikan / dihapus | Detail | Keputusan owner tertunda |
|---|---|---|---|---|---|
| Terminologi | Guanghuan, Origin, Origin Beast, Origin Devourer, Origin Parts, Nothingness | V15 changelog; D-020 | Spirit Realm/Ring/Pressure/Martial Soul/Spirit Beast/Dark Vienna, pita warna usia | GDD §2 | Q-08 |
| Progresi level | Lv 1 pra-awakening → 666; 9 realm; slot 1–9 | V15 §17, §20 (R-01) | — | GDD §3 | — |
| Awakening | Roll 1–100, mutasi 10 %, 2 rute bayar | V15 §18, §22 (R-02/03) | — | GDD §3 | — |
| Origin Devourer & Absorpsi | Devourer ≠ Absorpsi; 1 hari in-game; Satiety; gagal = Origin hilang | V15 §19 (R-04/05) | Pseudo-kode "destroy Guanghuan" (prosa dipakai) | GDD §3 | Q-04, Q-11 |
| Aura Repulsion | Mekanik V15 (bubble, approach circle, 5 penilaian, ambang, paralel dgn absorpsi) + **waktu note mengikuti lagu** + jalur tahan untuk melodi panjang | V15 §19 + D-068 | "Bukan bagan musik tetap" (V15) diubah sebagian | GDD §9, SDD §6 | Q-06 |
| Stat / Meridian Web | 17 Base Stat, 6 path × 133 node, 6 SP/node, bunga 6 kelopak, topologi berbeda | V15 §6, §16 (R-07/08) | Tata letak polar seragam (kode lama) | GDD §4 | — |
| Kelas & Skill Tree | 8 kelas, tree per kelas aktif, 4 Ultimate, Advanced Class tersembunyi | V15 §8–15 (R-09) | — | GDD §4 | — |
| Equipment | 7 slot; Specialist EQP Lv 80+, 216 SP bersyarat; Potential | V15 §26 (R-10) | — | GDD §5 | Rumus (delegasi Claude) |
| Ekosistem Lv 80+ | Ekologi berperan, Territorial Leader, party/NPC | V15 §27 (R-12) | — | GDD §6 | — |
| Cerita | Opening O1–O5, MQ 01–12, cabang, E1–E2, C1–C3 | V3 (R-13) | — | GDD §8 | — |
| Area & mob | Area luas; zona per bracket level; 3–4 mob/bracket; level-gap taunt/fear; transisi nyata | D-050…054 | — | GDD §6, PRD-MOB/WLD | angka usulan |
| Air & lingkungan | 3 lapis; puddle memantul+riak; sungai/kolam tak walkable; kedalaman, riak arah; awan | V15 §23 + D-042…045, 059 | — | GDD §7, PRD-WTR | — |
| Siklus hari/malam | Fungsional; cahaya & bayangan obor; refleksi langit di danau; BGM malam pelan | D-065…067 | — | GDD §7, PRD-DAY | Q-04, Q-05 |
| Combat feedback | Damage 3 identitas, shake sesuai kekuatan, HP bar mob tersembunyi | V15 §24 + D-054, D-057 | — | GDD §5 | detail awal UK |
| HUD | Referensi owner (kuning/hitam bersudut); HP/Qi/**Satiety** (bawah Qi); EXP tipis di bawah layar; slot skill + frame kosong; penanda auto berputar | D-035…056 | HUD lama (kode) | GDD §10, PRD-HUD | C-07 |
| UI input | Ketuk-1 pindah pointer, ketuk-2 konfirmasi — semua menu | D-032, D-061 | — | PRD-UI | — |
| Quest/Log/Loot | Tab quest fleksibel; log teks kiri-bawah; popup loot di atas player | D-062, 063 | — | PRD-UI | — |
| NPC presentasi | Outline bercahaya + bokeh saat bicara; bust bergetar/gelap | D-033, D-064 | — | PRD-UI | posisi bust UK |
| Menu utama | Wallpaper animasi baru (`d625b69a`); tombol kiri; tak boleh beku | D-031, D-060 | Wallpaper `f7ca4fbf` (ditarik) | PRD-MEN | Q-01, Q-02 |
| Audio | CRI ADX terpisah; BGM day = Unfortunate Sleeping God; 12 channel | D-021, D-023 | Audio WebView (dilarang CI) | SDD §7 | Q-05 |
| Renderer/performa | Offline; Tecno Spark Go 1 (4 GB); opsi grafis | D-010 | — | SDD §3, ADR-001 | Q-03 |
| Platform/proses | Basis #429; jangan build APK tanpa izin; pertahankan fitur Pocket | D-008 | — | SDP | — |

## Daftar aturan V15/V3 yang **tidak** diubah owner (CR)
Seluruh V15 §1–§27 kecuali baris "Digantikan" di atas. V3 seluruhnya kecuali catatan C-01 (pendekatan aset).

## Kosong / tidak diketahui
Posisi bust persis (D-032); rincian awal damage-popup/shake (D-057); isi referensi gambar/MP4 lama; lore repository (V15 §27.2).
