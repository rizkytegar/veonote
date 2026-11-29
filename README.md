# Veo Note

Veo Note is a general-purpose notes app with custom categories and nine built-in templates. Use it to capture everyday notes, organize them by category, and browse them by week.

## Usage

1. Open **Home** for the quick-start guide and built-in templates. Choosing a template opens a new note with its prompts filled in.
2. In **Catatan** (Notes), choose **Catatan baru** (New note) and enter a title, category, date, and note body. Use **Sisipkan template** (Insert template) to add editable prompts to the note.
3. Open **Kelola kategori** (Manage categories) to create a category with your own prompts. Deleting a custom category moves its notes to **Umum** (General).
4. Search by title or note body, and use **Sematkan** (Pin) to keep important notes at the top of matching results. The archive shows all dates by default.
5. Navigate weeks with **Sebelumnya** (Previous), **Berikutnya** (Next), or the date picker. Weeks run Monday through Sunday in your browser's local time. Choose **Semua tanggal** (All dates) to view notes from every week.

The built-in templates are Developer Worklog, Study Planner, Job Application Tracker, Personal Expense Tracker, Freelancer Timesheet, Meeting Notes, Project Planner, Habit Tracker, and Travel Planner.

## Storage and offline access

Veo Note stores notes in `localStorage` for the current browser and site origin. Notes from an earlier version on the same origin appear in **Umum** (General). Localhost, Vercel Preview, and Vercel Production each have separate storage.

To use Veo Note offline, open the production build while online and wait for the service worker to cache the app.

## Development

Use Node.js 22 and npm. Veo Note uses React, TypeScript, Tailwind CSS 3, and Vite.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

To test offline access, run the production build and preview commands, open the app, and wait for the service worker to activate. Then enable offline mode in DevTools and reload the Notes page.

## Vercel

Import the repository with the **Vite** preset. Use `npm run build` as the build command and `dist` as the output directory. The included `vercel.json` supports direct navigation to routes such as `/notes` and `/add-note`. Use the `dev/veonote` branch for a Preview Deployment.

## Contributing

See the [contribution guide](./contribution.md).
