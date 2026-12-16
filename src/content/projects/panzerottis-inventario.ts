import type { ProjectEntry } from '@/lib/projects/types';

const panzerottisInventario: ProjectEntry = {
  slug: "panzerottis-inventario",
  title_en: "Panzerottis el Rey — Inventory",
  title_es: "Panzerottis el Rey — Inventario",
  subtitle_en: "Stock and cost control for an Italian-style restaurant",
  subtitle_es: "Control de stock y costos para un restaurante de comida italiana",
  cover_image_url: "/projects/panzerottis-inventario/cover.png",
  gallery_images: [
    "/projects/panzerottis-inventario/gallery-01.png",
    "/projects/panzerottis-inventario/gallery-02.png",
    "/projects/panzerottis-inventario/gallery-03.png",
  ],
  tags: ["Laravel", "PHP", "MySQL", "Vite", "Freelance", "Restaurant", "Inventory"],
  live_url: null,
  repo_url: null,
  description_en: `# Panzerottis el Rey — Inventory

A **freelance backend** for a family-owned panzerotti restaurant in Colombia. The owner needed visibility into **ingredient stock**, daily prep counts, and per-dish food cost so they could price competitively without bleeding margin.

## What it covers

- **Ingredient catalog** with purchase units and recipe units (e.g. flour bought in 25kg sacks, used in grams).
- **Recipe sheets** that compute per-dish cost from current ingredient prices.
- **Daily prep log** with low-stock warnings before the lunch rush.
- **Owner dashboard** with weekly cost trends and margin per item.

\`\`\`php
// Recipe cost recomputed on every ingredient price change
public function computeCost(): float {
    return $this->ingredients
        ->sum(fn ($i) => $i->quantity * $i->ingredient->latest_price);
}
\`\`\`

Built with **Laravel** + **MySQL** + **Vite** front-end views. Boring stack on purpose — the client's local developer needs to maintain it after handoff.
`,
  description_es: `# Panzerottis el Rey — Inventario

Un **backend freelance** para una panzerottería familiar en Colombia. La dueña necesitaba visibilidad sobre el **stock de ingredientes**, los conteos diarios de prep y el costo de comida por plato para poder fijar precios sin sangrar margen.

## Lo que cubre

- **Catálogo de ingredientes** con unidades de compra y de receta (ej. harina comprada en sacos de 25kg, usada en gramos).
- **Fichas técnicas** que calculan el costo por plato desde los precios actuales de ingredientes.
- **Log diario de prep** con alertas de stock bajo antes del pico del almuerzo.
- **Dashboard de la dueña** con tendencias semanales de costo y margen por ítem.

\`\`\`php
// Costo de receta recalculado en cada cambio de precio
public function computeCost(): float {
    return $this->ingredients
        ->sum(fn ($i) => $i->quantity * $i->ingredient->latest_price);
}
\`\`\`

Construido con **Laravel** + **MySQL** + vistas **Vite**. Stack aburrido a propósito — el desarrollador local del cliente lo mantiene después del handoff.
`,
};

export default panzerottisInventario;
