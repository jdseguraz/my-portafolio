import type { ProjectEntry } from '@/lib/projects/types';

const agiltech: ProjectEntry = {
  slug: "agiltech",
  title_en: "Agiltech — BusinessTech landing",
  title_es: "Agiltech — Landing BusinessTech",
  subtitle_en: "Marketing site for an enterprise tech consultancy: AI, web apps, mobile, process automation.",
  subtitle_es: "Sitio de marketing para una consultora tech B2B: IA, WebApps, mobile y automatización de procesos.",
  cover_image_url: "/projects/agiltech/cover.png",
  gallery_images: [],
  tags: ["Vite", "React", "Tailwind", "Framer Motion", "Landing", "SEO", "BusinessTech", "B2B"],
  live_url: "https://agiltech.tech/",
  repo_url: "https://github.com/jdseguraz/Agiltech_landings",
  description_en: `## Context

Agiltech positions itself as a **BusinessTech** consultancy — software, automation and AI built for enterprise customers that want concrete results, not technology fashion. I owned the **landing site** end-to-end: visual language, component architecture and shipping.

## What I built

- **Single-page marketing site** in **Vite + React 18 + Tailwind**, with **Framer Motion** for entrance and interaction animations.
- **Distinctive hero** with a Matrix-style canvas effect tinted in the brand green (\`#00c289\`), grid pattern overlay and animated radial glows — built from scratch with the Canvas API, not a library.
- **Service offering blocks** for the four pillars: enterprise AI, WebApps & SaaS, native iOS / Android apps, and process automation.
- **SEO foundation** baked in: full Open Graph + Twitter Card meta, JSON-LD \`Organization\` + \`FAQPage\` schemas, canonical URL, PWA manifest and language hints — all in \`index.html\` from day one.

## Highlights

- **Performance-first**: static Vite build deploys to any static host, no SSR overhead needed for a marketing page.
- **Brand-aligned motion**: every animation reinforces the "tech that works" message — purposeful, not decorative.
- **Bilingual-ready architecture** even though the current copy ships in Spanish.

## Stack

Vite · React 18 · Tailwind CSS · Framer Motion · Phosphor Icons · Canvas API · JSON-LD structured data
`,
  description_es: `## Contexto

Agiltech se posiciona como una consultora **BusinessTech** — software, automatización e IA diseñados para clientes corporativos que buscan resultados concretos, no moda tecnológica. Tomé el **landing site** end-to-end: lenguaje visual, arquitectura de componentes y shipping.

## Lo que construí

- **Sitio de marketing single-page** en **Vite + React 18 + Tailwind**, con **Framer Motion** para animaciones de entrada e interacción.
- **Hero distintivo** con un efecto Matrix en canvas tintado en el verde de marca (\`#00c289\`), grid pattern overlay y glows radiales animados — hecho desde cero con Canvas API, sin librerías.
- **Bloques de oferta** para los cuatro pilares: IA empresarial, WebApps & SaaS, apps nativas iOS / Android, y automatización de procesos.
- **Base de SEO** sólida desde el día uno: Open Graph + Twitter Card completos, schemas JSON-LD \`Organization\` + \`FAQPage\`, canonical URL, PWA manifest y hints de idioma — todo en \`index.html\`.

## Lo destacable

- **Performance-first**: build estático de Vite que se despliega en cualquier static host, sin overhead de SSR para una página de marketing.
- **Motion alineado a la marca**: cada animación refuerza el mensaje de "tech que funciona" — intencional, no decorativo.
- **Arquitectura bilingüe-ready** aunque la copia actual sale en español.

## Stack

Vite · React 18 · Tailwind CSS · Framer Motion · Phosphor Icons · Canvas API · datos estructurados JSON-LD
`,
};

export default agiltech;
