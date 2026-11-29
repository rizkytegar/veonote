import { Button, Heading } from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import { defaultCategories, generalCategory } from '../notes';

export function Home() {
  return (
    <>
      <section className="hero rounded-3xl px-6 py-10 sm:px-12 sm:py-14">
        <Heading as="h1" size="2xl" maxW="2xl">
          Catat apa saja. Kelompokkan sesuai kebutuhan.
        </Heading>
        <p className="mt-5 max-w-xl text-lg text-slate-600 dark:text-slate-300">
          Simpan ide sehari-hari, lacak lamaran kerja, atau susun rencana
          belajar dalam satu ruang catatan.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button as={Link} to="/notes" colorScheme="purple">
            Buka catatan
          </Button>
          <Button
            as={Link}
            to="/add-note"
            variant="outline"
            colorScheme="purple"
          >
            Catatan baru
          </Button>
        </div>
      </section>
      <section className="mt-10" aria-labelledby="guide-title">
        <Heading id="guide-title" as="h2" size="md">
          Cara menggunakan Veo Note
        </Heading>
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
      <section className="mt-9" aria-labelledby="templates-title">
        <Heading id="templates-title" as="h2" size="md">
          Template bawaan
        </Heading>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {defaultCategories
            .filter(({ id }) => id !== generalCategory)
            .map(({ id, name, description }) => (
              <li key={id} className="surface p-5">
                <Heading as="h3" size="sm">
                  {name}
                </Heading>
                <p className="mt-2 text-muted">{description}</p>
                <Button
                  as={Link}
                  to={`/add-note?category=${id}&template=1`}
                  size="sm"
                  mt="3"
                  variant="outline"
                  colorScheme="purple"
                >
                  Gunakan template
                </Button>
              </li>
            ))}
        </ul>
      </section>
      <section className="mt-9 max-w-3xl" aria-labelledby="storage-title">
        <Heading id="storage-title" as="h2" size="md">
          Penyimpanan dan akses offline
        </Heading>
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
