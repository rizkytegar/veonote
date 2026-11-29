import { useState, type FormEvent } from 'react';
import { defaultCategories, type Category } from '../notes';

interface Props {
  categories: Category[];
  onSave: (category: Category) => boolean;
  onDelete: (id: string) => boolean;
}

export function Categories({ categories, onSave, onDelete }: Props) {
  const [editing, setEditing] = useState<Category>();
  const [error, setError] = useState('');
  const custom = categories.filter(
    ({ id }) => !defaultCategories.some((item) => item.id === id),
  );

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') ?? '').trim();

    if (
      !name ||
      categories.some(
        (item) =>
          item.id !== editing?.id &&
          item.name.toLowerCase() === name.toLowerCase(),
      )
    ) {
      setError('Gunakan nama kategori yang belum dipakai.');
      return;
    }
    setError('');
    const saved = onSave({
      id: editing?.id ?? crypto.randomUUID(),
      name,
      description: '',
      prompts: String(data.get('prompts') ?? '')
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
    });
    if (saved) {
      event.currentTarget.reset();
      setEditing(undefined);
    }
  }

  return (
    <section className="surface p-5 sm:p-7">
      <h2 className="text-lg font-semibold [overflow-wrap:anywhere]">
        Kelola kategori
      </h2>
      {custom.length > 0 && (
        <ul className="mt-4 divide-y divide-slate-200 dark:divide-slate-700">
          {custom.map((category) => (
            <li
              key={category.id}
              className="flex flex-wrap items-center justify-between gap-2 py-2"
            >
              <span className="break-all">{category.name}</span>
              <div className="flex gap-2">
                <button
                  className="btn btn-quiet btn-sm"
                  type="button"
                  onClick={() => {
                    setError('');
                    setEditing(category);
                  }}
                >
                  Edit
                </button>
                <button
                  className="btn btn-quiet btn-danger btn-sm"
                  type="button"
                  onClick={() => {
                    if (
                      window.confirm(
                        `Hapus kategori "${category.name}"? Catatannya akan dipindahkan ke Umum.`,
                      ) &&
                      onDelete(category.id) &&
                      editing?.id === category.id
                    ) {
                      setEditing(undefined);
                    }
                  }}
                >
                  Hapus
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <form
        key={editing?.id ?? 'new'}
        onSubmit={submit}
        className="mt-4 space-y-4"
      >
        <div className="field-label">
          <label htmlFor="category-name">Nama kategori</label>
          <input
            id="category-name"
            className="control"
            required
            name="name"
            maxLength={60}
            defaultValue={editing?.name}
          />
        </div>
        <div className="field-label">
          <label htmlFor="category-prompts">
            Panduan template (opsional, satu per baris)
          </label>
          <textarea
            id="category-prompts"
            className="control"
            name="prompts"
            maxLength={600}
            defaultValue={editing?.prompts.join('\n')}
          />
        </div>
        {error && <p role="alert">{error}</p>}
        <div className="flex flex-wrap gap-2">
          <button className="btn btn-primary" type="submit">
            {editing ? 'Simpan perubahan' : 'Tambah kategori'}
          </button>
          {editing && (
            <button
              className="btn btn-quiet"
              type="button"
              onClick={() => {
                setError('');
                setEditing(undefined);
              }}
            >
              Batal
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
