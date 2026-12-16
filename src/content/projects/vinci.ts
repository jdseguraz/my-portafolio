import type { ProjectEntry } from '@/lib/projects/types';

const vinci: ProjectEntry = {
  slug: "vinci",
  title_en: "Vinci — Portfolio space for artists",
  title_es: "Vinci — Espacio de portafolio para artistas",
  subtitle_en: "Final SENA project: a place where artists can create and showcase their work.",
  subtitle_es: "Proyecto final del SENA: un lugar donde los artistas pueden crear y mostrar su obra.",
  cover_image_url: "/projects/vinci/cover.png",
  gallery_images: [],
  tags: ["SENA", "Final Project", "Full Stack", "Portfolio", "Artists", "laravel"],
  live_url: null,
  repo_url: "https://github.com/j-segura/vinci_final_project",
  description_en: `## Context

Vinci is the technology final project I built to graduate from the SENA Software Analysis & Development program. The product idea: a space where artists can create profiles, upload work and showcase their personal portfolio to the public.

## What I built

- **End-to-end ownership** of the product as a graduation project — from requirements capture to delivery.
- **Artist-centric data model** designed around a user → portfolio → work-piece hierarchy.
- **Public showcase flow** so that anyone visiting could browse artists and their pieces without an account.
- **Creator workflows** to manage profile, upload work, and curate what gets shown.

## Why it mattered

Beyond the grade, this was the project where I locked in a habit that still shapes how I work today: **shipping the smallest end-to-end slice first, then iterating** — rather than gold-plating one corner before any flow worked.

## Stack

See repository for current state.
`,
  description_es: `## Contexto

Vinci es el proyecto final de tecnología que construí para graduarme del programa de Análisis y Desarrollo de Software del SENA. La idea del producto: un espacio donde los artistas pueden crear perfiles, subir su obra y mostrar su portafolio personal al público.

## Lo que construí

- **Ownership end-to-end** del producto como proyecto de grado — desde captura de requerimientos hasta entrega.
- **Modelo de datos centrado en el artista** diseñado alrededor de la jerarquía usuario → portafolio → obra.
- **Flujo público de showcase** para que cualquier visitante pudiera explorar artistas y sus obras sin necesidad de cuenta.
- **Workflows para creadores** para gestionar perfil, subir obras y curar lo que se muestra.

## Por qué importa

Más allá de la nota, este fue el proyecto donde fijé un hábito que todavía marca cómo trabajo: **shippear primero el slice end-to-end más chico posible y después iterar** — en vez de pulir un rincón antes de tener un flujo funcionando.

## Stack

Ver el repositorio para el estado actual.
`,
};

export default vinci;
