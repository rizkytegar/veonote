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
      pinned: note?.pinned,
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
      <h1 className="mb-6 text-2xl font-semibold [overflow-wrap:anywhere]">
        {note ? 'Edit catatan' : 'Catatan baru'}
      </h1>
      <form onSubmit={submit} className="space-y-5">
        <div className="field-label">
          <label htmlFor="note-title">Judul</label>
          <input
            id="note-title"
            className="control"
            required
            name="title"
            defaultValue={note?.title}
            maxLength={100}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="field-label">
            <label htmlFor="note-category">Kategori</label>
            <select
              id="note-category"
              className="control"
              value={categoryId}
              onChange={(event) => setCategoryId(event.target.value)}
            >
              {categories.map(({ id, name }) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </select>
          </div>
          <div className="field-label">
            <label htmlFor="note-date">Tanggal</label>
            <input
              id="note-date"
              className="control"
              type="date"
              required
              name="date"
              defaultValue={dateInputValue(
                note ? new Date(note.date) : initialDate,
              )}
            />
          </div>
        </div>
        <div className="field-label">
          <label htmlFor="note-body">Isi catatan</label>
          <textarea
            id="note-body"
            className="control"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={10}
          />
        </div>
        {category && category.prompts.length > 0 && (
          <button
            className="btn"
            type="button"
            onClick={insertTemplate}
            disabled={templateLines.length === 0}
          >
            Sisipkan template
          </button>
        )}
        {error && (
          <p role="alert" className="text-red-700 dark:text-red-300">
            {error}
          </p>
        )}
        <div className="flex flex-wrap gap-3">
          <button className="btn btn-primary" type="submit">
            Simpan catatan
          </button>
          <Link className="btn btn-quiet" to="/notes">
            Batal
          </Link>
        </div>
      </form>
    </section>
  );
}
