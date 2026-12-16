import type { ProjectEntry } from '@/lib/projects/types';

const dialogica: ProjectEntry = {
  slug: "dialogica",
  title_en: "Dialógica",
  title_es: "Dialógica",
  subtitle_en: "Landing page for a Colombian consulting practice",
  subtitle_es: "Landing page para una consultora colombiana",
  cover_image_url: "/projects/dialogica/cover.png",
  gallery_images: [
    "/projects/dialogica/gallery-01.png",
    "/projects/dialogica/gallery-02.png",
    "/projects/dialogica/gallery-03.png",
  ],
  tags: ["React", "Vite", "TailwindCSS", "Landing", "Freelance", "Consulting"],
  live_url: "https://dialogica.com.co/",
  repo_url: null,
  description_en: `# Dialógica

A **freelance delivery**: a polished, responsive landing for a Colombian consulting firm. The brief asked for an editorial, calm aesthetic that mirrors the consultancy's communications style.

## What it shipped

- **Hero with rotating quotes** from the firm's leadership.
- **Service grid** that collapses gracefully on mobile without losing visual hierarchy.
- **Testimonials carousel** with autoplay and pause-on-hover.
- **Contact form** wired to email + SMS gateway for low-latency lead response.

Built with **React + Vite** for fast iteration during stakeholder reviews, and **TailwindCSS** for design tokens that stay consistent across breakpoints.
`,
  description_es: `# Dialógica

Una **entrega freelance**: una landing pulida y responsiva para una consultora colombiana. El brief pedía una estética editorial y calma que reflejara el estilo comunicacional de la consultora.

## Lo que se entregó

- **Hero con quotes rotatorios** de los líderes de la firma.
- **Grid de servicios** que colapsa con elegancia en mobile sin perder jerarquía visual.
- **Carrusel de testimonios** con autoplay y pause-on-hover.
- **Formulario de contacto** conectado a email + gateway de SMS para respuesta de leads en baja latencia.

Construido con **React + Vite** para iteración rápida durante revisiones con stakeholders, y **TailwindCSS** para tokens de diseño consistentes en todos los breakpoints.
`,
};

export default dialogica;
