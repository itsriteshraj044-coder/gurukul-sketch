/**
 * Gallery categories. To rename a category, change its `label` only —
 * the `id` is what artworks reference. To add one, add an entry here and
 * use its id in src/data/artworks.ts.
 */
export type CategoryId =
  | 'spiritual'
  | 'watercolour'
  | 'landscapes'
  | 'floral'
  | 'portraits'
  | 'realism'
  | 'decor';

export type Category = {
  id: CategoryId;
  label: string;
  /** Short line used on cards. */
  blurb: string;
  /** Brand accent used for the category label. */
  accent: string;
  /** Hide the gallery filter while the category has no artwork. */
  hideWhenEmpty?: boolean;
};

export const categories: Category[] = [
  { id: 'spiritual', label: 'Spiritual & Indian Art', blurb: 'Buddha, Radha Krishna, Ganesha and Indian contemporary pieces in bold colour.', accent: 'var(--c-purple)' },
  { id: 'watercolour', label: 'Watercolour', blurb: 'Cottages, hills, ponds and still life in light, transparent washes.', accent: 'var(--c-royal)' },
  { id: 'landscapes', label: 'Landscapes on Canvas', blurb: 'Mountains, lakes and sunsets painted rich and large on canvas.', accent: 'var(--c-orange)' },
  { id: 'floral', label: 'Floral & Botanical', blurb: 'Lotus ponds and leafy branches for calm, elegant walls.', accent: 'var(--c-green)' },
  { id: 'portraits', label: 'Pencil Portraits', blurb: 'Graphite portraits drawn from your photograph, with soft tonal shading.', accent: 'var(--c-navy)' },
  { id: 'realism', label: 'Realistic Scenes', blurb: 'Everyday life and people, painted with light, mood and detail.', accent: 'var(--c-red)' },
  { id: 'decor', label: 'Art for Interiors', blurb: 'Pieces planned for a specific room, office or home.', accent: 'var(--c-gold-deep)' },
];

export const categoryById = (id: string): Category | undefined => categories.find((c) => c.id === id);
