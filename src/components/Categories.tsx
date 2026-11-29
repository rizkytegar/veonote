import {
  Button,
  FormControl,
  FormLabel,
  Heading,
  Input,
  Textarea,
} from '@chakra-ui/react';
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
      <Heading as="h2" size="md">
        Kelola kategori
      </Heading>
      {custom.length > 0 && (
        <ul className="mt-4 divide-y divide-slate-200 dark:divide-slate-700">
          {custom.map((category) => (
            <li
              key={category.id}
              className="flex flex-wrap items-center justify-between gap-2 py-2"
            >
              <span className="break-all">{category.name}</span>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    setError('');
                    setEditing(category);
                  }}
                >
                  Edit
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  colorScheme="red"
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
                </Button>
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
        <FormControl isRequired>
          <FormLabel>Nama kategori</FormLabel>
          <Input name="name" maxLength={60} defaultValue={editing?.name} />
        </FormControl>
        <FormControl>
          <FormLabel>Panduan template (opsional, satu per baris)</FormLabel>
          <Textarea
            name="prompts"
            maxLength={600}
            defaultValue={editing?.prompts.join('\n')}
          />
        </FormControl>
        {error && <p role="alert">{error}</p>}
        <div className="flex flex-wrap gap-2">
          <Button type="submit" colorScheme="purple">
            {editing ? 'Simpan perubahan' : 'Tambah kategori'}
          </Button>
          {editing && (
            <Button
              variant="ghost"
              onClick={() => {
                setError('');
                setEditing(undefined);
              }}
            >
              Batal
            </Button>
          )}
        </div>
      </form>
    </section>
  );
}
