import {
  Button,
  FormControl,
  FormLabel,
  Heading,
  Input,
  Select,
  Text,
  Textarea,
} from '@chakra-ui/react';
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { dateInputValue } from '../dates';
import { generalCategory, type Category, type Note } from '../notes';

interface Props {
  categories: Category[];
  note?: Note;
  prefillTemplate?: boolean;
  initialCategory: string;
  initialDate: Date;
  onSave: (note: Note) => void;
}

function missingTemplateLines(
  category: Category | undefined,
  description: string,
) {
  const lines = description.split('\n');
  return (category?.prompts ?? [])
    .map((prompt) => `${prompt}:`)
    .filter(
      (heading) => !lines.some((line) => line.trimStart().startsWith(heading)),
    );
}

export function NoteEditor({
  categories,
  note,
  prefillTemplate = false,
  initialCategory,
  initialDate,
  onSave,
}: Props) {
  const [categoryId, setCategoryId] = useState(
    note?.categoryId ?? initialCategory,
  );
  const category = categories.find(({ id }) => id === categoryId);
  const [description, setDescription] = useState(
    () =>
      note?.description ??
      (prefillTemplate ? missingTemplateLines(category, '').join('\n') : ''),
  );
  const [error, setError] = useState('');
  const templateLines = missingTemplateLines(category, description);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const title = String(form.get('title') ?? '').trim();
    const day = String(form.get('date') ?? '');
    const date = new Date(`${day}T12:00:00`);

    if (!title || !day || Number.isNaN(date.getTime())) {
      setError('Isi judul dan tanggal catatan yang valid.');
      return;
    }
    setError('');
    onSave({
      id: note?.id ?? crypto.randomUUID(),
      title,
      date:
        note && dateInputValue(new Date(note.date)) === day
          ? note.date
          : date.toISOString(),
      description: description.trim(),
      categoryId: category?.id ?? generalCategory,
    });
  }

  function insertTemplate() {
    setDescription(
      [description.trimEnd(), templateLines.join('\n')]
        .filter(Boolean)
        .join('\n\n'),
    );
  }

  return (
    <section className="surface mx-auto max-w-2xl p-5 sm:p-8">
      <Heading as="h1" size="lg" mb="6">
        {note ? 'Edit catatan' : 'Catatan baru'}
      </Heading>
      <form onSubmit={submit} className="space-y-5">
        <FormControl isRequired>
          <FormLabel>Judul</FormLabel>
          <Input name="title" defaultValue={note?.title} maxLength={100} />
        </FormControl>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormControl>
            <FormLabel>Kategori</FormLabel>
            <Select
              value={categoryId}
              onChange={(event) => setCategoryId(event.target.value)}
            >
              {categories.map(({ id, name }) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </Select>
          </FormControl>
          <FormControl isRequired>
            <FormLabel>Tanggal</FormLabel>
            <Input
              type="date"
              name="date"
              defaultValue={dateInputValue(
                note ? new Date(note.date) : initialDate,
              )}
            />
          </FormControl>
        </div>
        <FormControl>
          <FormLabel>Isi catatan</FormLabel>
          <Textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            minH="44"
          />
        </FormControl>
        {category && category.prompts.length > 0 && (
          <Button
            variant="outline"
            type="button"
            onClick={insertTemplate}
            isDisabled={templateLines.length === 0}
          >
            Sisipkan template
          </Button>
        )}
        {error && (
          <Text role="alert" className="text-red-700 dark:text-red-300">
            {error}
          </Text>
        )}
        <div className="flex flex-wrap gap-3">
          <Button type="submit" colorScheme="purple">
            Simpan catatan
          </Button>
          <Button as={Link} to="/notes" variant="ghost">
            Batal
          </Button>
        </div>
      </form>
    </section>
  );
}
