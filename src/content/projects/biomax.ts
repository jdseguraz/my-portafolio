import type { ProjectEntry } from '@/lib/projects/types';

const biomax: ProjectEntry = {
  slug: 'biomax',
  title_en: 'BIO+ · Peptides, explained with science',
  title_es: 'BIO+ · Péptidos, explicados con ciencia',
  subtitle_en: 'Peptide encyclopedia and catalogue with an AI assistant and WhatsApp sales',
  subtitle_es: 'Enciclopedia y catálogo de péptidos con asistente de IA y ventas por WhatsApp',
  cover_image_url: '/projects/biomax/home.jpg',
  gallery_images: ['/projects/biomax/peptide-detail.jpg', '/projects/biomax/encyclopedia.jpg', '/projects/biomax/support.jpg', '/projects/biomax/talks.jpg'],
  tags: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Anthropic', 'AG Grid', 'Blender', 'Freelance'],
  live_url: 'https://www.biomassd.com/',
  repo_url: null,
  description_en: `## Context
BIO+ is a team of doctors, nutritionists and medical advisers selling peptides. They wanted people to learn from science, not from promises, and to reach an adviser when they are ready to buy.

## What I built
- A home built around an **AI assistant**: visitors ask anything about peptides and get short, educational answers, with a handoff to a human adviser on WhatsApp.
- A searchable **peptide encyclopedia** with 23 entries and filters (single peptides and blends). Each page has the typical dose, route, mechanism of action, molecular data and a quick guide, and an **anatomical figure that lights up the areas where the peptide is studied**.
- Sections for the team's training and support, for its live and in-person **talks**, and for the lab's **certificates of analysis**.
- A visual identity with depth: an opening cinematic rendered in **Blender** and a glass DNA helix behind the pages.
- An admin to manage the catalogue, settings and **bulk upload from Excel**, behind Supabase sign-in. Bilingual.
`,
  description_es: `## Contexto
BIO+ es un equipo de médicos, nutricionistas y asesores que vende péptidos. Querían que la gente aprendiera desde la ciencia y no desde las promesas, y que llegara a un asesor cuando estuviera lista para comprar.

## Lo que construí
- Un home construido alrededor de un **asistente de IA**: el visitante pregunta lo que quiera sobre péptidos y recibe respuestas cortas y educativas, con paso a un asesor humano por WhatsApp.
- Una **enciclopedia de péptidos** con 23 fichas, buscador y filtros (individuales y mezclas). Cada ficha trae dosis típica, vía, mecanismo de acción, información molecular y una guía rápida, y una **figura anatómica que ilumina las zonas donde se estudia el péptido**.
- Secciones para la formación y el acompañamiento del equipo, para sus **conversatorios** virtuales y presenciales, y para los **certificados de análisis** del laboratorio.
- Una identidad visual con profundidad: una animación de entrada renderizada en **Blender** y una hélice de ADN de cristal que acompaña las páginas.
- Un panel de administración para el catálogo, la configuración y la **carga masiva desde Excel**, con inicio de sesión en Supabase. Bilingüe.
`,
};

export default biomax;
