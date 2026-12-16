import type { ProjectEntry } from '@/lib/projects/types';

const nova: ProjectEntry = {
  slug: "nova",
  title_en: "Nova — Home automation prototype",
  title_es: "Nova — Prototipo de domótica",
  subtitle_en: "Flutter Web prototype for a home-automation startup — UI design + frontend by me.",
  subtitle_es: "Prototipo en Flutter Web para una startup de domótica — diseño de UI + frontend por mí.",
  cover_image_url: "/projects/nova/cover.png",
  gallery_images: [
    "/projects/nova/gallery-01.png",
  ],
  tags: ["Flutter", "Dart", "Flutter Web", "UI Design", "Prototype", "Startup", "Domotics"],
  live_url: null,
  repo_url: "https://github.com/jdseguraz/nova_app",
  description_en: `## Context

Nova is a web prototype I built for a domotics (home automation) startup that needed a working demo to validate their product idea with users and investors. I owned **both the design and the implementation** — mockups first, then the Flutter Web code.

## My role

- **Product design**: defined the visual language and laid out the screens from scratch — no existing design system, no UI handoff.
- **Frontend implementation**: built the prototype in **Flutter Web**, translating my own mockups into a working app.
- **Single-handed delivery**: from blank canvas to clickable prototype, ready to put in front of users.

## Why Flutter Web

The startup wanted **one codebase that could later target mobile** without rebuilding. Flutter Web let me ship a working web prototype fast while keeping the door open to native iOS / Android on the same source.

## Stack

Flutter · Dart · Flutter Web · Figma (mockups) · Material Design
`,
  description_es: `## Contexto

Nova es un prototipo web que construí para una startup de domótica que necesitaba una demo funcional para validar su idea con usuarios e inversionistas. Tomé **tanto el diseño como la implementación** — primero los mockups, después el código en Flutter Web.

## Mi rol

- **Diseño de producto**: definí el lenguaje visual y maqueté las pantallas desde cero — sin sistema de diseño previo, sin handoff de UI.
- **Implementación frontend**: construí el prototipo en **Flutter Web**, traduciendo mis propios mockups a una app funcional.
- **Entrega solo**: de lienzo en blanco a prototipo clickeable, listo para poner frente a usuarios.

## Por qué Flutter Web

La startup quería **un solo codebase que después pudiera apuntar a mobile** sin reescribir. Flutter Web me permitió shippear un prototipo web rápido y dejar la puerta abierta a iOS / Android nativo sobre la misma base.

## Stack

Flutter · Dart · Flutter Web · Figma (mockups) · Material Design
`,
};

export default nova;
