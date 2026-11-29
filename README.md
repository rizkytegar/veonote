# Veo Note

Veo Note adalah ruang catatan umum dengan kategori bebas dan lima template bawaan. Buat catatan harian, pisahkan konteks lewat kategori, dan telusuri arsip berdasarkan minggu.

## Penggunaan

1. Buka **Home** untuk melihat panduan dan memilih template.
2. Di **Catatan**, pilih **Catatan baru** dan isi judul, kategori, tanggal, dan isi. **Sisipkan template** menambahkan panduan ke isi catatan yang sedang ditulis.
3. Pilih **Kelola kategori** untuk membuat kategori dan panduan sendiri. Menghapus kategori kustom memindahkan catatannya ke **Umum**.
4. Gunakan **Sebelumnya**, **Berikutnya**, atau pemilih tanggal untuk berpindah minggu. Minggu dihitung Senin hingga Minggu menurut waktu lokal browser. Pilih **Semua tanggal** untuk melihat arsip tanpa batas minggu.

Template bawaan meliputi Developer Worklog, Study Planner, Job Application Tracker, Personal Expense Tracker, dan Freelancer Timesheet. Masing-masing menyediakan panduan teks yang bisa diedit di catatan.

Catatan lama dari penyimpanan Veo Note versi sebelumnya pada origin yang sama masuk ke kategori **Umum**. Data tersimpan di `localStorage` pada browser dan origin saat ini. Untuk akses offline, buka build produksi sekali sampai service worker selesai memasang cache. Data dari localhost, Preview, dan Production Vercel tersimpan terpisah.

## Pengembangan

Gunakan Node.js 22 dan npm. Aplikasi memakai React, TypeScript, Chakra UI 2, Tailwind CSS 3, dan Vite.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

Untuk memeriksa mode offline, jalankan `npm run build` lalu `npm run preview`, buka aplikasi, dan tunggu service worker aktif. Aktifkan mode offline di DevTools lalu muat ulang halaman Catatan.

## Vercel

Impor repositori di Vercel dan gunakan preset **Vite**. Perintah build adalah `npm run build` dan direktori output adalah `dist`. Konfigurasi `vercel.json` memungkinkan halaman seperti `/notes` dan `/add-note` dibuka langsung. Gunakan branch `dev/veonote` untuk Preview Deployment.

## Kontribusi

Lihat [panduan kontribusi](./contribution.md) dan [panduan Hacktoberfest 2024](https://github.com/rizkytegar/veonote/issues/33).
