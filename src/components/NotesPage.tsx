import { IconPin, IconPlus, IconSearch } from '@tabler/icons-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { addDays, dateInputValue, formatDate, startOfWeek } from '../dates';
import { type Category, type Workspace } from '../notes';
import { Categories } from './Categories';

export interface Filters {
  category: string;
  week: Date;
  weekly: boolean;
  query: string;
}

interface Props {
  workspace: Workspace;
  filters: Filters;
  onFilter: (filters: Filters) => void;
  onDeleteNote: (id: string) => void;
  onTogglePin: (id: string) => void;
  onSaveCategory: (category: Category) => boolean;
  onDeleteCategory: (id: string) => boolean;
}

export function NotesPage({
  workspace,
  filters,
  onFilter,
  onDeleteNote,
  onTogglePin,
  onSaveCategory,
  onDeleteCategory,
}: Props) {
  const [manageCategories, setManageCategories] = useState(false);
  const { week, weekly, category, query } = filters;
  const search = query.trim().toLocaleLowerCase('id');
  const hasFilters = Boolean(category || weekly || search);
  const end = addDays(week, 7);
  const notes = workspace.notes
    .filter((note) => {
      const date = new Date(note.date);
      return (
        (!category || note.categoryId === category) &&
        (!weekly || (date >= week && date < end)) &&
        (!search ||
          note.title.toLocaleLowerCase('id').includes(search) ||
          note.description.toLocaleLowerCase('id').includes(search))
      );
    })
    .sort(
      (a, b) =>
        Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)) ||
        new Date(b.date).getTime() - new Date(a.date).getTime(),
    );

  const params = new URLSearchParams();
  if (category) params.set('category', category);
  if (weekly && startOfWeek(new Date()).getTime() !== week.getTime())
    params.set('date', dateInputValue(week));

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-tight">Catatan</h1>
        <div className="flex flex-wrap gap-2">
          <button
            className="btn"
            type="button"
            aria-expanded={manageCategories}
            onClick={() => setManageCategories((open) => !open)}
          >
            Kelola kategori
          </button>
          <Link
            className="btn btn-primary"
            to={{ pathname: '/add-note', search: params.toString() }}
          >
            <IconPlus size={18} aria-hidden="true" />
            Catatan baru
          </Link>
        </div>
      </header>
      {manageCategories && (
        <Categories
          categories={workspace.categories}
          onSave={onSaveCategory}
          onDelete={onDeleteCategory}
        />
      )}
      <section className="surface p-5" aria-label="Filter catatan">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
          <div className="field-label sm:col-span-2 lg:col-span-1">
            <label htmlFor="note-search">Cari catatan</label>
            <span className="relative block">
              <IconSearch
                size={18}
                className="text-muted pointer-events-none absolute left-3 top-3.5"
                aria-hidden="true"
              />
              <input
                id="note-search"
                type="search"
                className="control pl-9"
                placeholder="Judul atau isi catatan"
                value={query}
                onChange={(event) =>
                  onFilter({ ...filters, query: event.target.value })
                }
              />
            </span>
          </div>
          <div className="field-label">
            <label htmlFor="filter-category">Kategori</label>
            <select
              id="filter-category"
              className="control"
              value={category}
              onChange={(event) =>
                onFilter({ ...filters, category: event.target.value })
              }
            >
              <option value="">Semua kategori</option>
              {workspace.categories.map(({ id, name }) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </select>
          </div>
          <div className="field-label">
            <label htmlFor="filter-range">Rentang waktu</label>
            <select
              id="filter-range"
              className="control"
              value={weekly ? 'week' : 'all'}
              onChange={(event) =>
                onFilter({ ...filters, weekly: event.target.value === 'week' })
              }
            >
              <option value="week">Per minggu</option>
              <option value="all">Semua tanggal</option>
            </select>
          </div>
        </div>
        {weekly && (
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <div className="field-label">
              <label htmlFor="filter-week">Pilih tanggal dalam minggu</label>
              <input
                id="filter-week"
                className="control"
                type="date"
                value={dateInputValue(week)}
                onChange={(event) => {
                  const date = new Date(`${event.target.value}T12:00:00`);
                  if (!Number.isNaN(date.getTime()))
                    onFilter({ ...filters, week: startOfWeek(date) });
                }}
              />
            </div>
            <nav
              aria-label="Navigasi minggu"
              className="flex flex-wrap items-center gap-2"
            >
              <button
                className="btn btn-sm"
                type="button"
                onClick={() =>
                  onFilter({ ...filters, week: addDays(week, -7) })
                }
              >
                Sebelumnya
              </button>
              <button
                className="btn btn-sm"
                type="button"
                onClick={() => onFilter({ ...filters, week: addDays(week, 7) })}
              >
                Berikutnya
              </button>
              <button
                className="btn btn-quiet btn-sm"
                type="button"
                onClick={() =>
                  onFilter({ ...filters, week: startOfWeek(new Date()) })
                }
              >
                Minggu ini
              </button>
            </nav>
          </div>
        )}
      </section>
      <div className="flex min-h-9 flex-wrap items-center justify-between gap-2">
        <p className="text-muted text-sm" aria-live="polite">
          {notes.length} catatan
          {weekly && ` · ${formatDate(week)} – ${formatDate(addDays(week, 6))}`}
        </p>
        {hasFilters && (
          <button
            type="button"
            className="btn btn-quiet btn-sm"
            onClick={() =>
              onFilter({ ...filters, category: '', weekly: false, query: '' })
            }
          >
            Reset filter
          </button>
        )}
      </div>
      {notes.length === 0 && (
        <div className="surface p-8 text-center">
          <p className="font-semibold">
            {hasFilters ? 'Tidak ada catatan yang cocok' : 'Belum ada catatan'}
          </p>
          <p className="text-muted mt-2">
            {hasFilters
              ? 'Coba kata kunci lain atau reset filter.'
              : 'Buat catatan pertama atau mulai dengan template.'}
          </p>
          {!hasFilters && (
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <Link to="/add-note" className="btn btn-primary">
                Catatan baru
              </Link>
              <Link to="/#templates-title" className="btn">
                Lihat template
              </Link>
            </div>
          )}
        </div>
      )}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {notes.map((note) => (
          <li key={note.id} className="surface flex min-w-0 flex-col gap-2 p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="badge">
                {
                  workspace.categories.find(({ id }) => id === note.categoryId)
                    ?.name
                }
              </span>
              <time className="text-sm text-muted" dateTime={note.date}>
                {formatDate(new Date(note.date))}
              </time>
            </div>
            <h2 className="text-lg font-semibold [overflow-wrap:anywhere]">
              {note.title}
            </h2>
            <p className="my-3 flex-1 whitespace-pre-wrap [overflow-wrap:anywhere]">
              {note.description}
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className={`btn btn-sm ${note.pinned ? 'btn-primary' : 'btn-quiet'}`}
                aria-pressed={Boolean(note.pinned)}
                aria-label={`Sematkan ${note.title}`}
                onClick={() => onTogglePin(note.id)}
              >
                <IconPin size={16} aria-hidden="true" />
                {note.pinned ? 'Disematkan' : 'Sematkan'}
              </button>
              <Link
                className="btn btn-sm"
                to={`/edit-note/${encodeURIComponent(note.id)}`}
                aria-label={`Edit ${note.title}`}
              >
                Edit
              </Link>
              <button
                className="btn btn-quiet btn-danger btn-sm"
                type="button"
                aria-label={`Hapus ${note.title}`}
                onClick={() => {
                  if (window.confirm(`Hapus catatan "${note.title}"?`))
                    onDeleteNote(note.id);
                }}
              >
                Hapus
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
