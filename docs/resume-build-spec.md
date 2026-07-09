# Resume Site — Build Brief (Next.js + Supabase + Vercel)

Personal resume website. Content lives in Supabase, edited directly via the Supabase **Table Editor** (no custom admin). Public site is read-only. Language: **English only**. Includes a **real "Download PDF" button** using `@react-pdf/renderer` (selectable text, direct file download). Formal/professional visual identity — deliberately different from any warm/playful design.

Stack: Next.js 16 (App Router) · React 19 · TypeScript · Tailwind v4 · `@supabase/supabase-js` · `@react-pdf/renderer` · Vercel.

---

## 1. Supabase — run this SQL in the SQL Editor

```sql
-- ===== TABLES =====
create table profile (
  id int primary key default 1,
  name text not null,
  headline text,
  summary text,
  email text,
  phone text,
  location text,
  photo_url text,
  socials jsonb default '[]'::jsonb,   -- [{ "label": "GitHub", "url": "https://..." }]
  constraint single_row check (id = 1)
);

create table experience (
  id uuid primary key default gen_random_uuid(),
  company text not null,
  role text not null,
  location text,
  start_date date,
  end_date date,                        -- null = present
  bullets text[] default '{}',
  sort_order int default 0,
  visible boolean default true
);

create table education (
  id uuid primary key default gen_random_uuid(),
  school text not null,
  degree text,
  field text,
  start_date date,
  end_date date,
  sort_order int default 0,
  visible boolean default true
);

create table skills (
  id uuid primary key default gen_random_uuid(),
  category text not null,
  name text not null,
  sort_order int default 0
);

create table projects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  url text,
  tech text[] default '{}',
  sort_order int default 0,
  visible boolean default true
);

-- ===== RLS: public READ only =====
alter table profile    enable row level security;
alter table experience enable row level security;
alter table education  enable row level security;
alter table skills     enable row level security;
alter table projects   enable row level security;

create policy "public read" on profile    for select to anon, authenticated using (true);
create policy "public read" on experience for select to anon, authenticated using (true);
create policy "public read" on education  for select to anon, authenticated using (true);
create policy "public read" on skills     for select to anon, authenticated using (true);
create policy "public read" on projects   for select to anon, authenticated using (true);
-- No insert/update/delete policies => anon cannot write.
-- All edits happen through the Supabase dashboard (service role bypasses RLS).
```

Then seed your own data in the Table Editor. Insert one `profile` row (leave `id` blank, it defaults to 1). Sorting is controlled by `sort_order` (ascending); hide entries with `visible = false`.

**Security rule (do not break):** the frontend uses the **anon key** for read-only. Never ship the service_role key to the client.

---

## 2. Env vars (`.env.local` + Vercel project settings)

```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

---

## 3. File structure

```
app/
  layout.tsx
  page.tsx                 // Server Component, export const revalidate = 60
lib/
  supabase.ts              // createClient(URL, ANON_KEY)
  data.ts                  // getResume() -> { profile, experience, education, skills, projects }
  types.ts
components/
  ResumeView.tsx           // client wrapper: renders sections + DownloadPDFButton
  sections/Header.tsx
  sections/Experience.tsx
  sections/Education.tsx
  sections/Skills.tsx
  sections/Projects.tsx
  pdf/ResumePDF.tsx        // @react-pdf/renderer Document
  pdf/DownloadPDFButton.tsx // 'use client', <PDFDownloadLink>
```

---

## 4. Data + rendering

- `lib/data.ts` exposes a single `getResume()` that runs the five reads in parallel (`Promise.all`), filters `visible`, orders by `sort_order`. Return typed data.
- `app/page.tsx` is a Server Component: `export const revalidate = 60`. Fetch via `getResume()`, pass the plain object into `<ResumeView data={...} />`. ISR means edits in the Table Editor show up within ~60s with zero redeploy.
- (Later, optional) instant updates: Supabase Database Webhook -> `/api/revalidate` -> `revalidatePath('/')`. Not needed for v1.

---

## 5. Download PDF (real file, react-pdf)

- `pdf/ResumePDF.tsx`: a `@react-pdf/renderer` `<Document>` that maps the same resume data into PDF primitives (`Page`, `View`, `Text`). A4, generous margins, single column, matches the on-screen hierarchy. Register a clean font (e.g. a serif for the name + a grotesque/sans for body) so the PDF isn't Helvetica-default.
- `pdf/DownloadPDFButton.tsx`: `'use client'`, uses `<PDFDownloadLink document={<ResumePDF data={data} />} fileName="<name>-resume.pdf">`. Render as a styled button; guard SSR (render only after mount, or dynamic import with `ssr: false`).
- Data is passed as props from the server page, so no client-side Supabase call is needed for the PDF.

---

## 6. Formal design direction (use the frontend-design skill)

Neutral and restrained — this is a professional resume, not a playful landing page.

- **Palette:** near-black ink on off-white/paper (not pure #fff), one restrained accent used sparingly (deep navy or muted teal). No offset/brutalist shadows.
- **Type:** a clean serif for the name/section headings (gravitas), a crisp sans for body (e.g. Inter/Public Sans). Strong hierarchy, generous line-height.
- **Layout:** single column, max-width ~720–820px, centered. Section labels small-caps or tracked-out uppercase. Lots of whitespace. Subtle hairline dividers between sections.
- **Print:** add a `@media print` stylesheet so `Cmd+P` also produces a clean page (hide the Download button + any nav in print).
- **Responsive:** looks right on mobile; the header (name/contact/socials) stacks cleanly.
- Keep motion minimal (a light fade-in at most) and respect `prefers-reduced-motion`.

---

## 7. One-day build order

1. **~30 min** — Supabase project, run the SQL, seed your data in the Table Editor.
2. **~90 min** — Scaffold Next app, `lib/supabase.ts` + `lib/data.ts`, Server Component rendering all sections with real data.
3. **~2 hr** — Formal design pass + responsive + print CSS.
4. **~90 min** — `ResumePDF` + `DownloadPDFButton`, verify the downloaded file looks clean.
5. **~30 min** — Deploy to Vercel, set env vars, (optional) custom domain.

## 8. Commit discipline

One concern per commit (schema/data-layer/sections/design/pdf/deploy). Build + eyeball before each commit; keep `git status` clean.
