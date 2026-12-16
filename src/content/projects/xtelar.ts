import type { ProjectEntry } from '@/lib/projects/types';

const xtelar: ProjectEntry = {
  slug: "xtelar",
  title_en: "Xtelar — DeepTech landing with i18n",
  title_es: "Xtelar — Landing DeepTech con i18n",
  subtitle_en: "Bilingual marketing site for a DeepTech subsidiary covering radar, satellite and drone systems.",
  subtitle_es: "Sitio de marketing bilingüe para una subsidiaria DeepTech que cubre radar, satélites y drones.",
  cover_image_url: "/projects/xtelar/cover.png",
  gallery_images: [],
  tags: ["Next.js 15", "React 19", "TypeScript", "Tailwind", "Framer Motion", "i18n", "Landing", "DeepTech", "SEO"],
  live_url: "https://xtelar.space/",
  repo_url: "https://github.com/jdseguraz/xtelar_landings",
  description_en: `## Context

Xtelar is the DeepTech arm of the Xori group — focused on radar, satellite identification and drone systems, with sectors spanning defense, government and enterprise. The landing had to communicate technical depth without losing accessibility, and ship in both Spanish and English from day one.

## What I built

- **Next.js 15 + React 19 + TypeScript** site, App Router, mirroring the architectural approach we settled on for the Xori Space landing.
- **Custom i18n layer** via a \`LanguageContext\` + \`t(key)\` hook — no library — keeping the bundle lean and the switch instant.
- **Cinematic hero**: AnimatePresence-driven slideshow over three asset variants (radar scanner, satellite, drone) with crossfade timing tuned so the imagery breathes without distracting from copy and CTAs.
- **Sectioned page composition**: Hero, About, Systems, Business Units, Philosophy, Sectors, Roadmap, Final CTA, Footer — same isolation pattern as Xori, optimized for fast copy iteration.
- **WhatsApp-first conversion**: primary CTAs route to a WhatsApp number rather than a contact form, matching the LATAM-B2B sales motion.

## Highlights

- **Two-language parity**: every section pulls copy from the same translation map, so the language switch never desynchronizes.
- **Performance budget kept**: AVIF + WebP imagery, \`priority\` only on the immediately-visible logo, static export ready.
- **Reusable architecture**: the section pattern established for Xori Space transferred 1:1, cutting setup time on Xtelar dramatically.

## Stack

Next.js 15 · React 19 · TypeScript · Tailwind CSS · Framer Motion · Phosphor Icons · Custom i18n (Context + hook)
`,
  description_es: `## Contexto

Xtelar es el brazo DeepTech del grupo Xori — enfocado en sistemas de radar, identificación satelital y drones, con sectores que abarcan defensa, gobierno y empresa. El landing tenía que comunicar profundidad técnica sin perder accesibilidad, y shippear en español e inglés desde el día uno.

## Lo que construí

- **Sitio en Next.js 15 + React 19 + TypeScript**, App Router, espejando el approach arquitectónico que asentamos para el landing de Xori Space.
- **Capa custom de i18n** vía un \`LanguageContext\` + hook \`t(key)\` — sin librería — manteniendo el bundle liviano y el switch instantáneo.
- **Hero cinematográfico**: slideshow manejado con AnimatePresence sobre tres assets (scanner radar, satélite, drone) con timing de crossfade calibrado para que la imagen respire sin distraer de la copia ni los CTAs.
- **Composición seccionada**: Hero, About, Systems, Business Units, Philosophy, Sectors, Roadmap, CTA Final, Footer — mismo patrón de aislamiento que en Xori, optimizado para iterar copia rápido.
- **Conversión vía WhatsApp**: los CTAs principales enrutan a un número de WhatsApp en vez de un form de contacto, alineado al motion de ventas B2B en LATAM.

## Lo destacable

- **Paridad two-language**: cada sección lee su copia del mismo mapa de traducciones, así el switch de idioma nunca se desincroniza.
- **Budget de performance respetado**: imágenes en AVIF + WebP, \`priority\` solo en el logo visible inmediatamente, listo para export estático.
- **Arquitectura reutilizable**: el patrón de secciones armado para Xori Space se transfirió 1:1, recortando dramáticamente el setup time de Xtelar.

## Stack

Next.js 15 · React 19 · TypeScript · Tailwind CSS · Framer Motion · Phosphor Icons · i18n custom (Context + hook)
`,
};

export default xtelar;
