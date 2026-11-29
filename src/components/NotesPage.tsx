import {
  Badge,
  Button,
  FormControl,
  FormLabel,
  Heading,
  Input,
  Select,
} from '@chakra-ui/react';
import { IconPlus } from '@tabler/icons-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { addDays, dateInputValue, formatDate, startOfWeek } from '../dates';
import { type Category, type Workspace } from '../notes';
import { Categories } from './Categories';

export interface Filters {
  category: string;
  week: Date;
  weekly: boolean;
}

interface Props {
  workspace: Workspace;
  filters: Filters;
  onFilter: (filters: Filters) => void;
  onDeleteNote: (id: string) => void;
  onSaveCategory: (category: Category) => boolean;
  onDeleteCategory: (id: string) => boolean;
}

export function NotesPage({
  workspace,
  filters,
  onFilter,
  onDeleteNote,
  onSaveCategory,
  onDeleteCategory,
}: Props) {
  const [manageCategories, setManageCategories] = useState(false);
  const { week, weekly, category } = filters;
  const end = addDays(week, 7);
  const notes = workspace.notes
    .filter((note) => {
      const date = new Date(note.date);
      return (
        (!category || note.categoryId === category) &&
        (!weekly || (date >= week && date < end))
      );
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const params = new URLSearchParams();
  if (category) params.set('category', category);
  if (weekly && startOfWeek(new Date()).getTime() !== week.getTime())
    params.set('date', dateInputValue(week));

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <Heading as="h1" size="xl">
          Catatan
        </Heading>
        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            aria-expanded={manageCategories}
            onClick={() => setManageCategories((open) => !open)}
          >
            Kelola kategori
          </Button>
          <Button
            as={Link}
            to={{ pathname: '/add-note', search: params.toString() }}
            colorScheme="purple"
            leftIcon={<IconPlus size={18} />}
          >
            Catatan baru
          </Button>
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
        <div className="grid gap-4 sm:grid-cols-2">
          <FormControl>
            <FormLabel>Kategori</FormLabel>
            <Select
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
            </Select>
          </FormControl>
          <FormControl>
            <FormLabel>Rentang waktu</FormLabel>
            <Select
              value={weekly ? 'week' : 'all'}
              onChange={(event) =>
                onFilter({ ...filters, weekly: event.target.value === 'week' })
              }
            >
              <option value="week">Per minggu</option>
              <option value="all">Semua tanggal</option>
            </Select>
          </FormControl>
        </div>
        {weekly && (
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <FormControl maxW="14rem">
              <FormLabel>Pilih tanggal dalam minggu</FormLabel>
              <Input
                type="date"
                value={dateInputValue(week)}
                onChange={(event) => {
                  const date = new Date(`${event.target.value}T12:00:00`);
                  if (!Number.isNaN(date.getTime()))
                    onFilter({ ...filters, week: startOfWeek(date) });
                }}
              />
            </FormControl>
            <nav
              aria-label="Navigasi minggu"
              className="flex flex-wrap items-center gap-2"
            >
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  onFilter({ ...filters, week: addDays(week, -7) })
                }
              >
                Sebelumnya
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => onFilter({ ...filters, week: addDays(week, 7) })}
              >
                Berikutnya
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() =>
                  onFilter({ ...filters, week: startOfWeek(new Date()) })
                }
              >
                Minggu ini
              </Button>
            </nav>
          </div>
        )}
      </section>
      <p className="text-muted" aria-live="polite">
        {notes.length} catatan
        {weekly && ` · ${formatDate(week)} – ${formatDate(addDays(week, 6))}`}
      </p>
      {notes.length === 0 && (
        <p className="surface p-8 text-center text-muted">
          Belum ada catatan untuk filter ini.
        </p>
      )}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {notes.map((note) => (
          <li key={note.id} className="surface flex min-w-0 flex-col p-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                colorScheme="purple"
                className="max-w-full whitespace-normal break-all"
              >
                {
                  workspace.categories.find(({ id }) => id === note.categoryId)
                    ?.name
                }
              </Badge>
              <time className="text-sm text-muted" dateTime={note.date}>
                {formatDate(new Date(note.date))}
              </time>
            </div>
            <Heading as="h2" size="md" mt="3" overflowWrap="anywhere">
              {note.title}
            </Heading>
            <p className="my-3 flex-1 whitespace-pre-wrap [overflow-wrap:anywhere]">
              {note.description}
            </p>
            <div className="flex gap-2">
              <Button
                as={Link}
                to={`/edit-note/${encodeURIComponent(note.id)}`}
                size="sm"
                variant="outline"
                aria-label={`Edit ${note.title}`}
              >
                Edit
              </Button>
              <Button
                size="sm"
                variant="ghost"
                colorScheme="red"
                aria-label={`Hapus ${note.title}`}
                onClick={() => {
                  if (window.confirm(`Hapus catatan "${note.title}"?`))
                    onDeleteNote(note.id);
                }}
              >
                Hapus
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
