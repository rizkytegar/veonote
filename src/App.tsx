import { IconMoon, IconNotebook, IconSun } from '@tabler/icons-react';
import { useEffect, useState } from 'react';
import {
  Link,
  NavLink,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from 'react-router-dom';
import { Home } from './components/Home';
import { NoteEditor } from './components/NoteEditor';
import { NotesPage, type Filters } from './components/NotesPage';
import { startOfWeek } from './dates';
import {
  defaultCategories,
  generalCategory,
  loadWorkspace,
  saveWorkspace,
  type Category,
  type Note,
  type Workspace,
} from './notes';

function App() {
  const [initial] = useState(() => {
    try {
      return { workspace: loadWorkspace(localStorage), readable: true };
    } catch {
      return {
        workspace: { categories: defaultCategories, notes: [] },
        readable: false,
      };
    }
  });
  const [workspace, setWorkspace] = useState(initial.workspace);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState<Filters>(() => ({
    category: '',
    week: startOfWeek(new Date()),
    weekly: false,
    query: '',
  }));
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains('dark'),
  );

  useEffect(() => {
    const preference = window.matchMedia('(prefers-color-scheme: dark)');

    function followSystem(event: MediaQueryListEvent) {
      const root = document.documentElement;
      if (root.dataset.themePreference === 'manual') return;
      root.classList.toggle('dark', event.matches);
      setDark(event.matches);
    }

    preference.addEventListener('change', followSystem);
    return () => preference.removeEventListener('change', followSystem);
  }, []);

  function toggleColorMode() {
    const next = !dark;
    const root = document.documentElement;
    root.dataset.themePreference = 'manual';
    root.classList.toggle('dark', next);
    setDark(next);
    try {
      localStorage.setItem('veonote.theme', next ? 'dark' : 'light');
    } catch {
      // The theme still applies for this session when storage is unavailable.
    }
  }
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const requestedCategory = params.get('category');
  const selectedCategory =
    workspace.categories.find(({ id }) => id === requestedCategory)?.id ??
    generalCategory;
  const requestedDate = new Date(`${params.get('date')}T12:00:00`);

  function commit(next: Workspace) {
    if (!initial.readable) return false;
    try {
      saveWorkspace(localStorage, next);
      setWorkspace(next);
      setError('');
      return true;
    } catch {
      setError(
        'Perubahan belum tersimpan. Periksa ruang penyimpanan dan izin browser, lalu coba lagi.',
      );
      return false;
    }
  }

  function saveNote(note: Note) {
    const notes = workspace.notes.some(({ id }) => id === note.id)
      ? workspace.notes.map((existing) =>
          existing.id === note.id ? note : existing,
        )
      : [...workspace.notes, note];

    if (commit({ ...workspace, notes })) {
      setFilters({
        ...filters,
        query: '',
        category: filters.category ? note.categoryId : '',
        week: startOfWeek(new Date(note.date)),
      });
      navigate('/notes');
    }
  }

  function saveCategory(category: Category) {
    const categories = workspace.categories.some(({ id }) => id === category.id)
      ? workspace.categories.map((existing) =>
          existing.id === category.id ? category : existing,
        )
      : [...workspace.categories, category];
    return commit({ ...workspace, categories });
  }

  function deleteCategory(id: string) {
    const saved = commit({
      categories: workspace.categories.filter((category) => category.id !== id),
      notes: workspace.notes.map((note) =>
        note.categoryId === id
          ? { ...note, categoryId: generalCategory }
          : note,
      ),
    });
    if (saved && filters.category === id)
      setFilters({ ...filters, category: generalCategory });
    return saved;
  }

  return (
    <div className="min-h-dvh">
      <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold">
            <IconNotebook aria-hidden="true" />
            Veo Note
          </Link>
          <nav
            aria-label="Navigasi utama"
            className="flex flex-wrap items-center gap-3 sm:gap-5"
          >
            <NavLink to="/" end className="app-link">
              Home
            </NavLink>
            <NavLink to="/notes" className="app-link">
              Catatan
            </NavLink>
            <button
              type="button"
              className="btn btn-sm"
              onClick={toggleColorMode}
            >
              {dark ? (
                <IconSun size={16} aria-hidden="true" />
              ) : (
                <IconMoon size={16} aria-hidden="true" />
              )}
              {dark ? 'Mode terang' : 'Mode gelap'}
            </button>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-7 sm:px-6 sm:py-10">
        {(!initial.readable || error) && (
          <div
            role="alert"
            className="surface mb-5 p-4 text-red-700 dark:text-red-300"
          >
            {error ||
              'Data catatan gagal dibaca. Perubahan dinonaktifkan agar data lama tetap aman.'}
          </div>
        )}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/notes"
            element={
              <NotesPage
                workspace={workspace}
                filters={filters}
                onFilter={setFilters}
                onDeleteNote={(id) => {
                  commit({
                    ...workspace,
                    notes: workspace.notes.filter((note) => note.id !== id),
                  });
                }}
                onTogglePin={(id) => {
                  commit({
                    ...workspace,
                    notes: workspace.notes.map((note) =>
                      note.id === id ? { ...note, pinned: !note.pinned } : note,
                    ),
                  });
                }}
                onSaveCategory={saveCategory}
                onDeleteCategory={deleteCategory}
              />
            }
          />
          <Route
            path="/add-note"
            element={
              <NoteEditor
                key={location.key}
                categories={workspace.categories}
                initialCategory={selectedCategory}
                prefillTemplate={params.get('template') === '1'}
                initialDate={
                  Number.isNaN(requestedDate.getTime())
                    ? new Date()
                    : requestedDate
                }
                onSave={saveNote}
              />
            }
          />
          <Route
            path="/edit-note/:id"
            element={<EditNote workspace={workspace} onSave={saveNote} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

function EditNote({
  workspace,
  onSave,
}: {
  workspace: Workspace;
  onSave: (note: Note) => void;
}) {
  const { id } = useParams();
  const note = workspace.notes.find((item) => item.id === id);
  if (!note)
    return (
      <div
        role="alert"
        className="surface flex flex-wrap items-center gap-4 p-4"
      >
        Catatan ini tidak ditemukan.
        <Link to="/notes" className="btn">
          Kembali
        </Link>
      </div>
    );
  return (
    <NoteEditor
      key={note.id}
      categories={workspace.categories}
      note={note}
      initialCategory={generalCategory}
      initialDate={new Date()}
      onSave={onSave}
    />
  );
}

export default App;
