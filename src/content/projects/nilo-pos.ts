import type { ProjectEntry } from '@/lib/projects/types';

const niloPos: ProjectEntry = {
  slug: "nilo-pos",
  title_en: "Nilo POS — POS system connected to Nilo ERP",
  title_es: "Nilo POS — Sistema POS conectado a Nilo ERP",
  subtitle_en: "Point-of-sale for inventory and invoicing, integrated with the Nilo ERP backend.",
  subtitle_es: "Punto de venta para inventario y facturación, integrado al backend del ERP Nilo.",
  cover_image_url: "/projects/nilo-pos/cover.png",
  gallery_images: [],
  tags: ["Vue.js", "TypeScript", "POS", "Inventory", "Invoicing", "Frontend Lead", "Multi-tenant"],
  live_url: null,
  repo_url: null,
  description_en: `## Context

Nilo POS is the point-of-sale product from Negocios Nex, designed to plug directly into the Nilo ERP for inventory and invoicing. I led the **frontend implementation** for the product.

> This is closed-source proprietary work for an employer. The notes below describe my contributions at a technical level — no production screenshots, code or customer data are shared.

## My role

- **Frontend lead**: owned the end-to-end frontend implementation of the POS surface.
- **ERP integration on the client**: wired the POS UI to the Nilo ERP data model so inventory adjustments, customer state and invoicing stayed in sync.
- **Invoicing flow**: built the screens and client-side logic for invoicing, including line items, customer linkage and totals.
- **Operational UX**: tuned the screens for fast cashier workflows — keyboard-first interactions, minimal clicks per sale, clear error states.

## Stack

Vue.js · TypeScript · REST APIs to Nilo ERP backend · Inventory + Invoicing domain
`,
  description_es: `## Contexto

Nilo POS es el producto de punto de venta de Negocios Nex, diseñado para integrarse directamente con el ERP Nilo para inventario y facturación. Lideré la **implementación frontend** del producto.

> Es trabajo propietario para un empleador, no open source. Lo que sigue describe mis aportes a nivel técnico — sin screenshots, código ni datos de clientes.

## Mi rol

- **Frontend lead**: ownership end-to-end de la implementación frontend de la superficie POS.
- **Integración con el ERP desde el cliente**: cableé la UI del POS al modelo de datos del ERP Nilo para que ajustes de inventario, estado del cliente y facturación se mantuvieran sincronizados.
- **Flujo de facturación**: armé las pantallas y la lógica cliente para facturar, incluyendo ítems de línea, vínculo con el cliente y totales.
- **UX operacional**: ajusté las pantallas para flujos rápidos de caja — interacción centrada en teclado, mínimos clicks por venta, estados de error claros.

## Stack

Vue.js · TypeScript · APIs REST al backend del ERP Nilo · Dominio de Inventario + Facturación
`,
};

export default niloPos;
