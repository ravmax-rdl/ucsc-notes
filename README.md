# UCSC Notes

An independent course-compilation archive for Computer Science notes and sample papers, organised by **year and semester**. Subject overviews and topics are curated in the app; note and paper PDF URLs are loaded live from Vercel Blob.

This project is **not affiliated with** the University of Colombo School of Computing (UCSC).

## Extending the archive

Add a new semester or year in [`app/data/catalog.ts`](app/data/catalog.ts) by appending a `Compilation` entry:

```ts
{
  id: "y2-sem01",
  year: 2,
  semester: 1,
  label: "Year 2 · Semester 01",
  shortLabel: "Y2 Sem 01",
  notesBlobPrefix: "Compilations_Y02_S01/",
  papersBlobPrefix: "Papers_Y02_S01/",
  subjects: [/* ... */],
}
```

Upload matching PDFs under those two Blob prefixes. The home page lists every compilation and merges files by basename. Subjects without an uploaded PDF show as "Coming soon", so a semester can be listed before its notes are ready. Sample-paper filenames reuse each subject's note basename with a `_01` / `_02` suffix (see `paperFilenames` in `app/data/catalog.ts`), e.g. `Computer_Systems.pdf` -> `Computer_Systems_01.pdf`, `Computer_Systems_02.pdf`.

## Stack

- React Router 8 (SSR) + Vite
- Tailwind CSS v4
- `@vercel/blob` for listing PDFs
- Motion for UI animation

## Setup

```bash
bun install
```

Environment variables:

| Variable                 | Purpose                                                     |
| ------------------------ | ----------------------------------------------------------- |
| `NOTES_STORE_ID`         | Vercel Blob store id (reference / dashboard)                |
| `NOTES_READ_WRITE_TOKEN` | Blob read-write token used by the server loader to `list()` |

Example Blob layout:

```text
Compilations_Y01_S01/
  Application_Lab.pdf
  Data_Structures_and_Program_Design_in_C.pdf
  Computer_Systems.pdf
  ...
Papers_Y01_S01/
  Application_Lab_01.pdf
  Application_Lab_02.pdf
  Data_Structures_and_Program_Design_in_C_01.pdf
  Data_Structures_and_Program_Design_in_C_02.pdf
  ...
Compilations_Y01_S02/
  Foundations_of_Algorithms.pdf
  Database_Management_Systems.pdf
  Object_Oriented_Modelling_and_Programming.pdf
  Internet_and_Web_Technologies.pdf
  Operating_System_Concepts.pdf
Papers_Y01_S02/
  Foundations_of_Algorithms_01.pdf
  Foundations_of_Algorithms_02.pdf
  ...
```

## Development

```bash
bun run dev
```

App: [http://localhost:5173](http://localhost:5173)

## Build

```bash
bun run build
bun run start
```

Typecheck:

```bash
bun run typecheck
```

## Deploy (Vercel)

1. Set `NOTES_READ_WRITE_TOKEN` (and optionally `NOTES_STORE_ID`) in the project environment.
2. Keep SSR enabled for the React Router build.
3. Upload PDFs under each compilation's note and paper Blob prefixes.

Each "Open Note" control links straight to the public Blob URL in a new tab; the "Paper 01" / "Paper 02" controls below it do the same for sample papers, when uploaded.
