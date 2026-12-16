import type { ProjectEntry } from '@/lib/projects/types';

const nilo: ProjectEntry = {
  slug: "nilo",
  title_en: "NILO — ERP for retail SMEs",
  title_es: "NILO — ERP para PyMEs del retail",
  subtitle_en: "Accounting and inventory modules for a multi-tenant ERP in production.",
  subtitle_es: "Módulos contables y de inventario para un ERP multi-tenant en producción.",
  cover_image_url: "/projects/nilo/cover.png",
  gallery_images: [],
  tags: ["Laravel", "PHP", "Vue.js", "MySQL", "Inertia", "ERP", "Multi-tenant", "Performance"],
  live_url: null,
  repo_url: null,
  description_en: `## Context

NILO is a multi-tenant ERP built by Negocios Nex, in production with active SMEs across Colombia. I joined the team as a Full Stack Developer working on both the Vue.js frontend and the Laravel backend.

> This is closed-source proprietary work for an employer. The notes below describe my contributions at a technical level — no production screenshots, code or customer data are shared.

## My role

- Designed and built modules in the **accounting** and **inventory** domains end-to-end (UI layout following the design team's spec + backend logic).
- Took on **incremental refactors** of large legacy components, splitting responsibilities into smaller sub-components and resolving reactivity edge cases without breaking existing behaviour.
- Built reusable patterns (search + filter badge + chips + mobile bottom sheet) applied consistently across inventory screens — reducing maintenance and unifying the UX.

## Highlights

- **Performance**: cut response times on accounting reports significantly by optimizing SQL queries, replacing N+1 loops with single JOINs, and moving expensive PHP logic into the database.
- **Tax compliance**: designed and built the **medios magnéticos** module for Colombian DIAN tax reporting, working directly with accountants to capture requirements and ensure compliance.
- **Data model**: contributed to schema design with focus on integrity, efficient indexing, and high availability.
- **Engineering hygiene**: aligned with team standards for security, performance and architecture; documented the technical decisions in the repo for the rest of the team.

## Stack

Laravel · PHP · Vue.js · MySQL · Inertia · Vite
`,
  description_es: `## Contexto

NILO es un ERP multi-tenant desarrollado por Negocios Nex, en producción con PyMEs activas en Colombia. Me sumé al equipo como Full Stack Developer trabajando tanto en el frontend Vue.js como en el backend Laravel.

> Es trabajo propietario para un empleador, no open source. Lo que sigue describe mis aportes a nivel técnico — sin screenshots, código ni datos de clientes.

## Mi rol

- Diseñé y construí módulos completos en los dominios **contable** e **inventario** (maquetación frontend siguiendo la pauta del equipo de diseño + lógica backend).
- Hice **refactors incrementales** de componentes legados de gran tamaño, separando responsabilidades en sub-componentes más chicos y resolviendo edge cases de reactividad sin romper funcionalidad existente.
- Encapsulé patrones reutilizables (búsqueda + filtros con badge + chips + bottom sheet en mobile) aplicados de forma consistente en los módulos de inventario — reduciendo mantenimiento y unificando la UX.

## Lo destacable

- **Performance**: reduje significativamente los tiempos de respuesta en reportes contables optimizando queries SQL, reemplazando bucles N+1 por JOINs únicos y moviendo lógica costosa de PHP a la base de datos.
- **Cumplimiento tributario**: diseñé y desarrollé el módulo de **medios magnéticos** para reportes DIAN, trabajando directamente con contadores para capturar requerimientos y asegurar el cumplimiento normativo colombiano.
- **Modelo de datos**: aporté al diseño del esquema con foco en integridad, indexado eficiente y disponibilidad.
- **Higiene de ingeniería**: alineado con los estándares del equipo en seguridad, performance y arquitectura; documenté decisiones técnicas en los repositorios para el resto del equipo.

## Stack

Laravel · PHP · Vue.js · MySQL · Inertia · Vite
`,
};

export default nilo;
