# Deutsch Cifocus v1.2 · Cara update di GitHub

Ini **update** aplikasi Jerman yang sudah ada. Pakai repository dan alamat yang sama. Tidak perlu repository baru.

## Langkah update (1 commit)

1. Unzip `Deutsch-Cifocus-v1.2.zip`. Isinya satu folder datar tanpa subfolder.
2. Buka repository aplikasi Jerman kamu di github.com.
3. Ketuk **Add file › Upload files**.
4. Pilih **semua file** dari folder hasil unzip, lalu upload sekaligus.
5. Di kotak commit tulis misalnya `Deutsch Cifocus v1.2`, lalu ketuk **Commit changes**. Cukup satu commit.
6. Tunggu 2–3 menit sampai GitHub Pages selesai memperbarui.
7. Buka aplikasinya **sekali secara online**, tutup, lalu buka lagi. Setelah itu aplikasi bisa dipakai offline.

Kalau tampilan lama masih muncul: tutup aplikasi sepenuhnya, tunggu sebentar, lalu buka lagi (versi baru diunduh di belakang layar).

## Daftar file

**Mengganti file lama** (nama sama): `index.html`, `sw.js`, `manifest.webmanifest`, `aussprache.html` (sekarang hanya mengarah ke bagian Aussprache yang baru).

**File baru:** `app.css`, `core.js`, `boot.js`, `scene.js`, `bank.js`, `pages.js`, `pages2.js`, `arena.js`, `sim.js`, `fritzi.js`, `data-ui.js`, `data-ui2.js`, `data-ui3.js`, `data-hilfe-en.js`, `data-tr.js`, `data-aus.js`, `data-a1.js`, `data-wa1.js`, `data-ta1.js`, `data-story.js`, `data-sima1.js`, `icon-180.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `CARA-PASANG.md`.

**Tidak dipakai lagi:** `app.js`, `suara.js`, `data-grammar.js`, `data-vocab.js`, `data-bank.js`, `data-misc.js`, `data-lab.js`, folder `icons/`, `CARA-PASANG.txt`.
File ini tidak dimuat dan tidak disimpan offline, jadi aman kalau dibiarkan. Kalau mau rapi, hapus kapan saja nanti.

## Kalau sudah upload v1 sebelumnya

Upload saja semua file v1.1 di atasnya dengan cara yang sama (1 commit). File dengan nama sama akan diganti; 2 file baru ikut masuk.

## Data & keamanan

- Progres lama (statistik, hari belajar, tema, kecepatan suara, draf) dipindahkan otomatis sekali ke format baru.
- Semua data baru memakai awalan `dcf_`. Cache offline bernama `dcf-v5`.
- Service worker hanya menghapus cache berawalan `dcf-` dan cache lama aplikasi Jerman ini (`deutsch-v1`, `deutsch-v2`). Cache IELTS (`ielts2-v1`) dan data `ielts2_` tidak disentuh.
- Tombol "Hapus data" di Profil hanya menghapus kunci `dcf_`.
- Foto profil disimpan hanya di perangkat ini.

## Suara di iPhone

Unduh suara Jerman: **Pengaturan › Aksesibilitas › Konten Lisan › Suara › Deutsch** (Anna/Markus, atau Petra/Viktor/Yannick versi Enhanced), lalu buka ulang aplikasi. Pilih suara di Profil.
