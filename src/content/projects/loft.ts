import type { ProjectEntry } from '@/lib/projects/types';

const loft: ProjectEntry = {
  slug: "loft",
  title_en: "Loft",
  title_es: "Loft",
  subtitle_en: "Your mental whiteboard, persistent",
  subtitle_es: "Tu pizarra mental, persistente",
  cover_image_url: "/projects/loft/cover.png",
  gallery_images: [
    "/projects/loft/gallery-01.png",
    "/projects/loft/gallery-02.png",
    "/projects/loft/gallery-03.png",
    "/projects/loft/gallery-04.png",
  ],
  tags: ["Next.js 16", "React 19", "Supabase", "Postgres RLS", "@dnd-kit", "Multi-tenant", "Tailwind v4"],
  live_url: "https://loft-tau.vercel.app/",
  repo_url: "https://github.com/jdseguraz/Loft",
  description_en: `# Loft

> Your mental whiteboard, persistent.

Loft is a **multi-tenant isolated kanban** built for independent professionals who need a personal space to capture ideas, opportunities, tasks and projects with **zero friction**.

One account, one board, all yours. **No collaboration, no teams, no sharing** — isolation is enforced at the database level via Postgres RLS, not just at the application layer.

## Philosophy

- **Zero capture friction**: click \`+\`, type markdown, press Enter. Nothing else.
- **Inbox-first**: capture now, organize later. The \`Limbo\` column is always ready.
- **Keyboard-first**: \`Cmd+K\` to search, drag with mouse or keyboard, visible shortcuts.

## Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 16 (App Router, Server Actions, RSC) |
| UI | React 19 + Tailwind v4 + shadcn primitives |
| DnD | \`@dnd-kit/core\` + \`@dnd-kit/sortable\` |
| Backend | Supabase (Postgres + Auth + RLS + \`pgvector\`) |
| Tests | Vitest + Testing Library + integration with real Supabase |
`,
  description_es: `# Loft

> Tu pizarra mental, persistente.

Loft es un **kanban multi-tenant aislado** pensado para profesionales independientes que necesitan un espacio personal donde capturar ideas, oportunidades, tareas y proyectos **sin fricción**.

Una sola cuenta, un solo board, todo tuyo. **Sin colaboración, sin equipos, sin sharing** — el aislamiento se aplica a nivel base de datos vía Postgres RLS, no sólo en la capa de aplicación.

## Filosofía

- **Fricción cero al capturar**: click \`+\`, escribir markdown, Enter. Nada más.
- **Inbox-first**: capturás primero, organizás después. La columna \`Limbo\` está siempre lista.
- **Keyboard-first**: \`Cmd+K\` para buscar, drag con mouse o teclado, atajos visibles.

## Stack

| Capa | Tecnología |
|---|---|
| Framework | Next.js 16 (App Router, Server Actions, RSC) |
| UI | React 19 + Tailwind v4 + primitivas shadcn |
| DnD | \`@dnd-kit/core\` + \`@dnd-kit/sortable\` |
| Backend | Supabase (Postgres + Auth + RLS + \`pgvector\`) |
| Tests | Vitest + Testing Library + integración con Supabase real |

\`\`\`sql
-- RLS aplica aislamiento por cuenta en cada lectura Y escritura
create policy "users_can_only_read_their_own_cards"
  on cards for select
  using (account_id = auth.uid());
\`\`\`
`,
};

export default loft;
