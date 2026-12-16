import type { ProjectEntry } from '@/lib/projects/types';

const xoriSpace: ProjectEntry = {
  slug: "xori-space",
  title_en: "Xori Space — Space education + DeepTech landing",
  title_es: "Xori Space — Landing de educación espacial + DeepTech",
  subtitle_en: "Marketing site for a space education and DeepTech organization built in Next.js 15 + React 19.",
  subtitle_es: "Sitio de marketing para una organización de educación espacial y DeepTech, en Next.js 15 + React 19.",
  cover_image_url: "/projects/xori-space/cover.png",
  gallery_images: [],
  tags: ["Next.js 15", "React 19", "TypeScript", "Tailwind", "Framer Motion", "Landing", "SEO", "RSC", "Space", "Education"],
  live_url: "https://xori.space/",
  repo_url: "https://github.com/jdseguraz/xori_landings",
  description_en: `## Context

Xori Space is a Colombian science, technology and education organization training the next generation of space explorers through **STEAM programs, applied AI and immersive experiences**. The landing communicates both the educational mission and the underlying DeepTech research surface — satellite identification, planetary-scale education powered by AI, and R&D for space, defense and human performance.

## What I built

- **Next.js 15 + React 19 + TypeScript** marketing site, App Router, server components by default, client components only where motion or interaction demanded it.
- **Composed home page**: Navbar, Hero, About, Business Units, Purpose / Vision, Impact Use Cases, Why Xori, Partners, Final CTA, Footer — each as an isolated section component so copy can iterate without touching layout.
- **Brand-aligned motion** with Framer Motion: animated blur orbs, scroll indicators and bullet cascades that feel calm and institutional, not flashy.
- **SEO + structured data**: full Open Graph + Twitter cards, \`EducationalOrganization\` JSON-LD schema including address, contact and social links, robots directives tuned for \`max-image-preview: large\`.

## Highlights

- **Server-first rendering**: most sections are RSC by default; the \`'use client'\` boundary is pushed as deep as possible.
- **Typed throughout**: TypeScript across pages, components and props — surface-level changes never sneak past the compiler.
- **Trust signaling**: copy and structured data both make it clear the organization works with governments, businesses and educational institutions across Latin America and Europe.

## Stack

Next.js 15 · React 19 · TypeScript · Tailwind CSS · Framer Motion · Phosphor Icons · JSON-LD (EducationalOrganization)
`,
  description_es: `## Contexto

Xori Space es una organización colombiana de ciencia, tecnología y educación que forma a la próxima generación de exploradores espaciales a través de **programas STEAM, IA aplicada y experiencias inmersivas**. El landing comunica tanto la misión educativa como la superficie de DeepTech subyacente — identificación satelital, educación a escala planetaria impulsada por IA, e I+D para espacio, defensa y rendimiento humano.

## Lo que construí

- **Sitio de marketing en Next.js 15 + React 19 + TypeScript**, App Router, server components por defecto, client components solo donde la animación o interacción lo exigían.
- **Home compuesto**: Navbar, Hero, About, Business Units, Propósito / Visión, Casos de Impacto, Why Xori, Partners, CTA Final, Footer — cada sección como componente aislado para que la copia itere sin tocar layout.
- **Motion alineado a la marca** con Framer Motion: orbes blur animados, indicadores de scroll y cascadas de bullets que se sienten calmados e institucionales, no flashy.
- **SEO + datos estructurados**: Open Graph + Twitter cards completos, schema JSON-LD \`EducationalOrganization\` con dirección, contacto y redes, directivas de robots calibradas para \`max-image-preview: large\`.

## Lo destacable

- **Renderizado server-first**: la mayoría de secciones son RSC por defecto; el límite \`'use client'\` se empuja lo más profundo posible.
- **Tipado en todo**: TypeScript en páginas, componentes y props — cambios superficiales no se cuelan al runtime.
- **Trust signaling**: la copia y los datos estructurados dejan claro que la organización trabaja con gobiernos, empresas e instituciones educativas en LATAM y Europa.

## Stack

Next.js 15 · React 19 · TypeScript · Tailwind CSS · Framer Motion · Phosphor Icons · JSON-LD (EducationalOrganization)
`,
};

export default xoriSpace;
