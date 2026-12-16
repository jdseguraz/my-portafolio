import type { ProjectEntry } from '@/lib/projects/types';

const spaceportGuajira: ProjectEntry = {
  slug: 'spaceport-guajira',
  title_en: 'Digital twin · SpacePort La Guajira',
  title_es: 'Gemelo digital · Puerto Espacial La Guajira',
  subtitle_en: 'A 3D digital twin of a proposed spaceport in La Guajira, Colombia',
  subtitle_es: 'Gemelo digital 3D de un puerto espacial propuesto en La Guajira, Colombia',
  cover_image_url: '/projects/spaceport-guajira/cover.jpg',
  gallery_images: ['/projects/spaceport-guajira/gallery-01.jpg'],
  tags: ['Three.js', 'Next.js 16', 'React 19', 'TypeScript', 'Digital twin', 'Simulation'],
  live_url: null,
  repo_url: null,
  description_en: `## Context
SpacePort Guajira is Xtelar's vision for a spaceport in La Guajira. To make the idea tangible for partners and investors, it needed more than renders: a place you can walk through and run a launch.

## What I built
- A **full-screen 3D digital twin** of the site: launch platform, integration hangars, control tower, the Xiro OS control centre, the administrative campus and the surrounding coast.
- A **launch simulation** with live telemetry (countdown, altitude, speed, stage status) and a step-by-step sequence from transport to stage separation and booster return.
- Toggleable labels and interface, plus the SpacePort landing that tells the story of the project.
`,
  description_es: `## Contexto
SpacePort Guajira es la visión de Xtelar de un puerto espacial en La Guajira. Para que la idea fuera tangible ante aliados e inversionistas hacía falta más que renders: un lugar que se pudiera recorrer y donde se pudiera simular un lanzamiento.

## Lo que construí
- Un **gemelo digital 3D a pantalla completa** del sitio: plataforma de lanzamiento, hangares de integración, torre de control, el centro de control de Xiro OS, el campus administrativo y la costa alrededor.
- Una **simulación de lanzamiento** con telemetría en vivo (cuenta regresiva, altitud, velocidad, estado de etapas) y una secuencia paso a paso desde el traslado hasta la separación de etapas y el retorno del propulsor.
- Etiquetas e interfaz que se pueden ocultar, y la landing de SpacePort que cuenta la historia del proyecto.
`,
};

export default spaceportGuajira;
