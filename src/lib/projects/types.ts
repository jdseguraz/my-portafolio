/**
 * A project as written in src/content/projects/<slug>.ts.
 * Bilingual fields come in _en/_es pairs; getLocalizedField falls back to the other
 * language when one is empty. Image paths are relative to public/ (e.g. /projects/loft/cover.png).
 */
export type ProjectEntry = {
  slug: string;
  title_en: string;
  title_es: string;
  subtitle_en: string;
  subtitle_es: string;
  /** Markdown, shown on the project page. */
  description_en: string;
  description_es: string;
  cover_image_url: string | null;
  gallery_images: string[];
  tags: string[];
  live_url: string | null;
  repo_url: string | null;
  /** Keeps the project off the site while it is being written. */
  draft?: boolean;
};

/** A project as the site uses it: the entry plus its id (the slug) and position. */
export type Project = ProjectEntry & {
  id: string;
  display_order: number;
};
