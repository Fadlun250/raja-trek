# Model motor (.glb)

Taruh berkas di folder ini dengan nama ID motor, misalnya `gahar_160.glb`. Motor tanpa berkas memakai bentuk bawaan game.

## Nama berkas

cempreng_110, sepuh_100, klasik_110, gembul_125, lincah_115, jago_150, lumpur_150, asap_135, bongsor_155, lanang_150, ngebul_150, kilat_155, gesit_125, tajam_160, raja_250, sangar_250_2t, gahar_160

Dua belas nama pertama juga boleh dipendekkan seperti di simpanan (`gembul.glb`). Huruf besar-kecil nama berkas harus persis.

## Nama node di dalam model

| Node | Perilaku |
|---|---|
| `bodyShell`, `frontMask`, `deckOrSpine`, `seat` | Turun saat ceper. `frontMask` hilang saat bodi dilepas |
| `frontWheel`, `rearWheel` | Berputar. Karet ban menipis saat ban cacing |
| `swingarmOrCvtCase`, `exhaust` | Mundur bersama roda belakang saat mounting dipanjangkan |
| `frontFork`, `rearShock` (opsional) | Memendek mengikuti ceper |

Huruf besar, spasi, garis bawah, dan nomor urut diabaikan: `Front_Wheel.001` tetap terbaca. Mesh lain ikut ke `bodyShell`. Setiap mesh harus terpisah: kalau roda menyatu dengan bodi, roda tidak bisa berputar.

## Warna

Material diwarnai dari menu Tampilan bila namanya mengandung kata ini:

- `cat` atau `paint`: cat bodi
- `aksen` atau `accent`: warna aksen
- `jok` atau `seat`: jok
- `velg` atau `rim`: velg

Bahan cat sebaiknya tanpa tekstur berwarna. Kalau tidak ada yang bernama cat, game memilih material polos terluas di `bodyShell`.

## Ekspor

- Skala, posisi, dan arah bebas. Game menyesuaikannya dari letak kedua roda.
- Simpan sebagai **glTF Binary (.glb)** tanpa kompresi Draco, Meshopt, atau KTX2.
- Sasaran untuk iPhone 11: di bawah 60 ribu segitiga, tekstur paling besar 1024 px, berkas di bawah 5 MB.

Livery, bentuk velg, knalpot, setang, dan pelat bawaan game tidak dipasang pada model luar.
