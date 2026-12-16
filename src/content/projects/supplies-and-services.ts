import type { ProjectEntry } from '@/lib/projects/types';

const suppliesAndServices: ProjectEntry = {
  slug: "supplies-and-services",
  title_en: "Supplies & Services",
  title_es: "Supplies & Services",
  subtitle_en: "Product catalog and WhatsApp order form for a B2B supplier",
  subtitle_es: "Catálogo y formulario de pedidos por WhatsApp para proveedor B2B",
  cover_image_url: "/projects/supplies-and-services/cover.png",
  gallery_images: [
    "/projects/supplies-and-services/gallery-01.png",
    "/projects/supplies-and-services/gallery-02.png",
    "/projects/supplies-and-services/gallery-03.png",
    "/projects/supplies-and-services/gallery-04.png",
  ],
  tags: ["React", "Vite", "Supabase", "Framer Motion", "WhatsApp API", "Freelance", "B2B"],
  live_url: null,
  repo_url: null,
  description_en: `# Supplies & Services

A **freelance project** for a B2B industrial supplies vendor in Colombia. The client sells via WhatsApp, so the brief was clear: a fast catalog with a **WhatsApp-first order flow**, not a checkout.

## Highlights

- **Searchable catalog** with category filters and image-heavy cards.
- **WhatsApp order form** that builds a pre-filled message with the cart contents and opens the vendor's WhatsApp Business number directly.
- **Hero carousel** powered by \`react-slick\` for promotional banners.
- **Framer Motion** for subtle in-view reveals — never flashy, just present.
- **Image optimization pass**: every asset converted to WebP, lazy-loaded below the fold.

Stack: **React + Vite + Supabase** for product data, **Framer Motion** for motion, **react-slick** for carousel.
`,
  description_es: `# Supplies & Services

Un **proyecto freelance** para un proveedor B2B de insumos industriales en Colombia. El cliente vende por WhatsApp, así que el brief fue claro: un catálogo rápido con un **flujo de pedido vía WhatsApp**, no un checkout.

## Lo destacado

- **Catálogo buscable** con filtros por categoría y cards con peso visual fuerte.
- **Formulario de pedido por WhatsApp** que arma un mensaje pre-cargado con el contenido del carrito y abre el WhatsApp Business del vendedor directo.
- **Carrusel del hero** con \`react-slick\` para banners promocionales.
- **Framer Motion** para reveals sutiles al hacer scroll — nunca flashy, sólo presentes.
- **Pasada de optimización de imágenes**: cada asset convertido a WebP, lazy-load debajo del fold.

\`\`\`tsx
function buildWhatsAppMessage(items: CartItem[]): string {
  const lines = items.map((it) => \`• \${it.name} x \${it.qty}\`);
  return encodeURIComponent(['Hola, quisiera cotizar:', ...lines].join('\\n'));
}
\`\`\`

Stack: **React + Vite + Supabase** para datos de producto, **Framer Motion** para movimiento, **react-slick** para carrusel.
`,
};

export default suppliesAndServices;
