import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { defaultCategories, generalCategory } from '../notes';

export function Home() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash === '#templates-title') {
      const heading = document.getElementById('templates-title');
      heading?.focus();
      heading?.scrollIntoView();
    }
  }, [hash]);
  return (
    <>
      <section className="hero rounded-3xl px-6 py-10 sm:px-12 sm:py-14">
        <h1 className="max-w-2xl text-3xl sm:text-5xl font-semibold [overflow-wrap:anywhere]">
          Catat apa saja. Kelompokkan sesuai kebutuhan.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-slate-600 dark:text-slate-300">
          Simpan ide sehari-hari, lacak lamaran kerja, atau susun rencana
          belajar dalam satu ruang catatan.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link className="btn btn-primary" to="/notes">
            Buka catatan
          </Link>
          <Link className="btn" to="/add-note">
            Catatan baru
          </Link>
        </div>
      </section>
      <section className="mt-9" aria-labelledby="templates-title">
        <h2
          id="templates-title"
          tabIndex={-1}
          className="text-lg font-semibold [overflow-wrap:anywhere]"
        >
          Template bawaan
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {defaultCategories
            .filter(({ id }) => id !== generalCategory)
            .map(({ id, name, description }) => (
              <li key={id} className="surface p-5">
                <h3 className="text-base font-semibold [overflow-wrap:anywhere]">
                  {name}
                </h3>
                <p className="mt-2 text-muted">{description}</p>
                <Link
                  className="btn btn-sm mt-3"
                  to={`/add-note?category=${id}&template=1`}
                >
                  Gunakan template
                </Link>
              </li>
            ))}
        </ul>
      </section>
      <section className="mt-10" aria-labelledby="guide-title">
        <h2
          id="guide-title"
          className="text-lg font-semibold [overflow-wrap:anywhere]"
        >
          Cara menggunakan Veo Note
        </h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-3">
          <li className="surface p-5">
            <strong>1. Pilih kategori</strong>
            <p className="mt-2 text-muted">
              Pakai kategori Umum, pilih salah satu template, atau buat kategori
              sendiri di halaman Catatan.
            </p>
          </li>
          <li className="surface p-5">
            <strong>2. Tulis catatan</strong>
            <p className="mt-2 text-muted">
              Isi judul, pilih tanggal, lalu tulis bebas. Gunakan Sisipkan
              template untuk menambahkan panduan isi.
            </p>
          </li>
          <li className="surface p-5">
            <strong>3. Temukan kembali</strong>
            <p className="mt-2 text-muted">
              Filter berdasarkan kategori dan minggu. Pilih Semua tanggal untuk
              melihat arsip.
            </p>
          </li>
        </ol>
      </section>
      <section className="mt-9 max-w-3xl" aria-labelledby="storage-title">
        <h2
          id="storage-title"
          className="text-lg font-semibold [overflow-wrap:anywhere]"
        >
          Penyimpanan dan akses offline
        </h2>
        <p className="mt-2 text-muted">
          Catatan tersimpan di browser dan alamat situs yang kamu gunakan.
          Setelah Veo Note dimuat dan cache offline siap, kamu bisa membukanya
          kembali tanpa internet. Menghapus data situs juga menghapus catatan di
          browser itu.
        </p>
      </section>
    </>
  );
}
