import type { ProjectEntry } from '@/lib/projects/types';

const trabelBi: ProjectEntry = {
  slug: "trabel-bi",
  title_en: "TRABEL BI — Travel analytics for corporate clients",
  title_es: "TRABEL BI — Analítica de viajes para clientes corporativos",
  subtitle_en: "Frontend and data engineering for an analytics product serving international corporate travel customers.",
  subtitle_es: "Frontend e ingeniería de datos para un producto de analítica de viajes corporativos internacionales.",
  cover_image_url: "/projects/trabel-bi/cover.png",
  gallery_images: [],
  tags: ["Nuxt.js", "Vue.js", "Node.js", "Highcharts", "REST", "Analytics", "BI", "SQL"],
  live_url: null,
  repo_url: null,
  description_en: `## Context

TRABEL BI is an analytics product built by Negocios Nex for corporate travel customers around the world. I worked as Frontend Developer and Data Analyst on a Nuxt.js + Vue.js codebase backed by a Node.js API.

> This is closed-source proprietary work for an employer. The notes below describe my contributions at a technical level — no production screenshots, code or customer data are shared.

## My role

- Built **advanced reports** with interactive charts and dynamic tables on a Nuxt.js + Vue.js frontend.
- Shipped entire modules from scratch by **reusing production components through configurable flags**, avoiding duplicated logic across similar flows.
- Led a **progressive migration of table libraries** to more performant, modern alternatives — preserving existing modals and custom features along the way.

## Highlights

- **Backend bug triage**: resolved complex performance and data-integrity bugs in the Node.js backend — including refactoring functions that returned inconsistent payloads and applying safe SQL-rewrite patterns at scale.
- **Roles & permissions module**: built the user module with granular access control and per-profile feature toggles.
- **APIs**: designed and consumed RESTful endpoints for real-time data processing.
- **Cross-functional**: worked with Product Manager to capture requirements and shape features, keeping deliveries aligned with product goals.

## Stack

Nuxt.js · Vue.js · Node.js · Highcharts · RESTful APIs · SQL
`,
  description_es: `## Contexto

TRABEL BI es un producto de analítica desarrollado por Negocios Nex para clientes corporativos de viajes a nivel internacional. Trabajé como Frontend Developer y Analista de Datos sobre una base Nuxt.js + Vue.js con un backend Node.js.

> Es trabajo propietario para un empleador, no open source. Lo que sigue describe mis aportes a nivel técnico — sin screenshots, código ni datos de clientes.

## Mi rol

- Desarrollé **reportes avanzados** con gráficos interactivos y tablas dinámicas en un frontend Nuxt.js + Vue.js.
- Construí módulos completos desde cero **reutilizando componentes de producción a través de flags configurables**, evitando duplicación de lógica entre flujos similares.
- Lideré una **migración progresiva de librerías de tablas** a alternativas más performantes y modernas — manteniendo modales y funcionalidades personalizadas existentes.

## Lo destacable

- **Triage de bugs backend**: resolví bugs complejos de performance e integridad de datos en el backend Node.js — incluyendo refactor de funciones que devolvían payloads inconsistentes y aplicación masiva de patrones seguros para reescritura de queries.
- **Módulo de usuarios con roles**: diseñé el módulo de usuarios con control de acceso granular y personalización de funcionalidades por perfil.
- **APIs**: diseñé y consumí endpoints RESTful para procesamiento de datos en tiempo real.
- **Cross-functional**: colaboré con Product Manager para captura de requerimientos y definición de funcionalidades, garantizando alineación con los objetivos del producto.

## Stack

Nuxt.js · Vue.js · Node.js · Highcharts · RESTful APIs · SQL
`,
};

export default trabelBi;
