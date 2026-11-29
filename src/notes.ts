export interface Category {
  id: string;
  name: string;
  description: string;
  prompts: string[];
}

export interface Note {
  id: string;
  title: string;
  description: string;
  date: string;
  categoryId: string;
}

export interface Workspace {
  notes: Note[];
  categories: Category[];
}

export const generalCategory = 'general';

export const defaultCategories: Category[] = [
  {
    id: generalCategory,
    name: 'Umum',
    description: 'Ide dan catatan sehari-hari.',
    prompts: [],
  },
  {
    id: 'worklog',
    name: 'Developer Worklog',
    description: 'Catat progres coding dan siapkan bahan standup.',
    prompts: ['Proyek', 'Selesai', 'Kendala', 'Berikutnya', 'Issue atau PR'],
  },
  {
    id: 'study',
    name: 'Study Planner',
    description: 'Susun target belajar dan materi yang perlu diulang.',
    prompts: ['Topik', 'Target', 'Progres', 'Materi untuk diulang'],
  },
  {
    id: 'jobs',
    name: 'Job Application Tracker',
    description: 'Simpan detail lamaran dan jadwal tindak lanjut.',
    prompts: [
      'Perusahaan',
      'Posisi',
      'Status',
      'Tindak lanjut',
      'Tautan lowongan',
    ],
  },
  {
    id: 'expenses',
    name: 'Personal Expense Tracker',
    description: 'Catat transaksi dan anggaran mingguan.',
    prompts: ['Transaksi', 'Kategori pengeluaran', 'Jumlah', 'Anggaran'],
  },
  {
    id: 'timesheet',
    name: 'Freelancer Timesheet',
    description: 'Catat pekerjaan, durasi, dan tarif untuk tagihan.',
    prompts: ['Klien', 'Proyek', 'Durasi', 'Tarif per jam'],
  },
];

const storageKey = 'veonote.workspace.v1';

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

function readNotes(value: unknown): Note[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item: unknown) => {
    if (
      !isRecord(item) ||
      (typeof item.id !== 'string' && typeof item.id !== 'number') ||
      typeof item.title !== 'string' ||
      typeof item.description !== 'string' ||
      typeof item.date !== 'string' ||
      Number.isNaN(new Date(item.date).getTime())
    )
      return [];

    return [
      {
        id: String(item.id),
        title: item.title,
        description: item.description,
        date: item.date,
        categoryId:
          typeof item.categoryId === 'string'
            ? item.categoryId
            : generalCategory,
      },
    ];
  });
}

function isCategory(value: unknown): value is Category {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.name === 'string' &&
    typeof value.description === 'string' &&
    Array.isArray(value.prompts) &&
    value.prompts.every((prompt: unknown) => typeof prompt === 'string')
  );
}

export function loadWorkspace(storage: Storage): Workspace {
  const current = storage.getItem(storageKey);
  if (current === null) {
    return {
      notes: readNotes(JSON.parse(storage.getItem('veonote') ?? '[]')),
      categories: defaultCategories,
    };
  }

  const workspace: unknown = JSON.parse(current);
  if (
    !isRecord(workspace) ||
    !Array.isArray(workspace.notes) ||
    !Array.isArray(workspace.categories)
  ) {
    throw new Error('Invalid workspace');
  }

  const categories = [
    ...defaultCategories,
    ...workspace.categories.filter(
      (item): item is Category =>
        isCategory(item) && !defaultCategories.some(({ id }) => id === item.id),
    ),
  ];
  const validIds = new Set(categories.map(({ id }) => id));

  return {
    categories,
    notes: readNotes(workspace.notes).map((note) => ({
      ...note,
      categoryId: validIds.has(note.categoryId)
        ? note.categoryId
        : generalCategory,
    })),
  };
}

export function saveWorkspace(storage: Storage, workspace: Workspace) {
  storage.setItem(storageKey, JSON.stringify(workspace));
}
