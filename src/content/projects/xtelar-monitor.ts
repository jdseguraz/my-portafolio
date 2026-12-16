import type { ProjectEntry } from '@/lib/projects/types';

const xtelarMonitor: ProjectEntry = {
  slug: 'xtelar-monitor',
  title_en: 'Xtelar Monitor',
  title_es: 'Xtelar Monitor',
  subtitle_en: 'Live geospatial and satellite intelligence on a 3D globe',
  subtitle_es: 'Inteligencia geoespacial y satelital en vivo sobre un globo 3D',
  cover_image_url: '/projects/xtelar-monitor/cover.jpg',
  gallery_images: [],
  tags: ['Next.js 16', 'React 19', 'TypeScript', 'Mapbox', 'MapLibre', 'Three.js', 'Supabase', 'Anthropic', 'Tailwind CSS'],
  live_url: null,
  repo_url: null,
  description_en: `## Context
Xtelar Space Systems needed one screen to watch what happens across Colombia and the world: critical infrastructure, environment, air traffic and space, from open data in real time.

## What I built
- A 3D globe with **30+ layers grouped by product**: Xiro (military sites, airports, energy, oil, submarine cables, data centres, dams, wells), Xirius (fire hotspots, deforestation, air quality, natural events, disasters, earthquakes), Xeria (live flights by type), Xignal (space weather, satellites) and Xori (STEAM talent).
- An alerts panel for Colombia (fires and earthquakes) and a live market ticker.
- **Xirius**, an AI agent you ask in plain language for a layer, a place or a data point.
- A pnpm monorepo with shared map, UI, ontology and data-connector packages.
`,
  description_es: `## Contexto
Xtelar Space Systems necesitaba una sola pantalla para ver lo que pasa en Colombia y el mundo: infraestructura crítica, ambiente, tráfico aéreo y espacio, a partir de datos abiertos en tiempo real.

## Lo que construí
- Un globo 3D con **más de 30 capas agrupadas por producto**: Xiro (instalaciones militares, aeropuertos, energía, petróleo, cables submarinos, centros de datos, represas, pozos), Xirius (focos de calor, deforestación, calidad del aire, eventos naturales, desastres, sismos), Xeria (vuelos en vivo por tipo), Xignal (clima espacial, satélites) y Xori (talento STEAM).
- Un panel de alertas para Colombia (incendios y sismos) y una cinta de mercado en vivo.
- **Xirius**, un agente de IA al que le pides en lenguaje natural una capa, un lugar o un dato.
- Un monorepo con pnpm y paquetes compartidos de mapa, UI, ontología y conectores de datos.
`,
};

export default xtelarMonitor;
