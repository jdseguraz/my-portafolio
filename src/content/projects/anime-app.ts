import type { ProjectEntry } from '@/lib/projects/types';

const animeApp: ProjectEntry = {
  slug: "anime-app",
  title_en: "Anime App",
  title_es: "App de Anime",
  subtitle_en: "GraphQL-powered anime explorer with persistent favorites",
  subtitle_es: "Explorador de anime con GraphQL y favoritos persistentes",
  cover_image_url: "/projects/anime-app/cover.png",
  gallery_images: [],
  tags: ["Next.js", "React", "TypeScript", "GraphQL", "Apollo Client", "Redux Toolkit", "TailwindCSS", "Jest"],
  live_url: null,
  repo_url: null,
  description_en: `# Anime App

A **front-end exploration** built around the public AniList GraphQL API. The app lets users search anime, apply filters across genres and seasons, drill into per-title details, and **flag favorites that persist across reloads** via local state hydration.

## Highlights

- Apollo Client driving paginated queries and cache normalization.
- Redux Toolkit for the favorites slice, persisted via the browser store.
- Test suite using **Jest + React Testing Library** for query mocks and slice reducers.

\`\`\`ts
const FAVORITES_KEY = 'anime-app:favorites';
export function persistFavorites(ids: number[]) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
}
\`\`\`

Originally a bootcamp delivery, evolved into a personal reference for combining GraphQL with Redux when both are needed for distinct concerns.
`,
  description_es: `# App de Anime

Un **ejercicio de front-end** construido sobre la API pública de AniList en GraphQL. Permite buscar anime, filtrar por géneros y temporadas, ver el detalle de cada título y **marcar favoritos que sobreviven a un refresh** vía hidratación desde almacenamiento local.

## Lo destacado

- Apollo Client manejando queries paginadas y caché normalizada.
- Redux Toolkit para el slice de favoritos, persistido en el navegador.
- Suite de tests con **Jest + React Testing Library** para mocks de query y reducers.

\`\`\`ts
const FAVORITES_KEY = 'anime-app:favorites';
export function persistFavorites(ids: number[]) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
}
\`\`\`

Originalmente una entrega de bootcamp, evolucionó como referencia personal para combinar GraphQL con Redux cuando ambos resuelven concerns distintos.
`,
};

export default animeApp;
