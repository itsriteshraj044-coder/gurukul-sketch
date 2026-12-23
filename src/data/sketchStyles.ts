import type { CategoryId } from './categories';

/**
 * Styles customers can order on the Custom Art page.
 * Edit freely: the enquiry form reads its options from this list.
 */
export type SketchStyle = {
  id: string;
  title: string;
  summary: string;
  bestFor: string;
  /** Example image. Leave out when there is no real example yet: a branded tile is shown instead. */
  image?: string;
  imageAlt?: string;
  /** Whether the form should ask how many people are in the artwork. */
  asksPeopleCount: boolean;
  galleryCategory?: CategoryId;
  accent: string;
};

export const sketchStyles: SketchStyle[] = [
  {
    id: 'spiritual', title: 'Spiritual Painting', accent: 'var(--c-purple)',
    summary: 'Buddha, Radha Krishna, Ganesha and other devotional subjects on canvas.',
    bestFor: 'Living rooms, pooja rooms, housewarming gifts',
    image: '/artwork/buddha-lotus-canvas-sm.webp', imageAlt: 'Buddha with lotus painting example',
    asksPeopleCount: false, galleryCategory: 'spiritual',
  },
  {
    id: 'pencil-portrait', title: 'Pencil Portrait', accent: 'var(--c-navy)',
    summary: 'A graphite portrait of one person, a couple or a family, drawn from your photograph.',
    bestFor: 'Anniversaries, birthdays, weddings, gifts for parents',
    image: '/artwork/couple-pencil-portrait-sm.webp', imageAlt: 'Pencil couple portrait example',
    asksPeopleCount: true, galleryCategory: 'portraits',
  },
  {
    id: 'landscape', title: 'Landscape on Canvas', accent: 'var(--c-orange)',
    summary: 'Mountains, lakes, valleys and sunsets, painted large for a statement wall.',
    bestFor: 'Living rooms, offices, hotel and reception walls',
    image: '/artwork/mountain-lake-canvas-sm.webp', imageAlt: 'Mountain lake painting example',
    asksPeopleCount: false, galleryCategory: 'landscapes',
  },
  {
    id: 'watercolour', title: 'Watercolour Painting', accent: 'var(--c-royal)',
    summary: 'Light, fresh watercolours of homes, places, still life or a scene from your photo.',
    bestFor: 'Your home or hometown, travel memories, gifts',
    image: '/artwork/red-roof-cottage-watercolour-sm.webp', imageAlt: 'Watercolour cottage example',
    asksPeopleCount: false, galleryCategory: 'watercolour',
  },
  {
    id: 'indian-contemporary', title: 'Indian Contemporary Art', accent: 'var(--c-red)',
    summary: 'Bold, stylised figures and colour inspired by Indian traditions.',
    bestFor: 'Feature walls, cafés, boutiques and modern homes',
    image: '/artwork/woman-contemporary-canvas-sm.webp', imageAlt: 'Indian contemporary painting example',
    asksPeopleCount: false, galleryCategory: 'spiritual',
  },
  {
    id: 'floral', title: 'Floral & Botanical', accent: 'var(--c-green)',
    summary: 'Lotus ponds, leaves and flowers in calm, elegant colour schemes.',
    bestFor: 'Bedrooms, dining areas, matching your interior colours',
    image: '/artwork/lotus-pond-canvas-sm.webp', imageAlt: 'Lotus pond painting example',
    asksPeopleCount: false, galleryCategory: 'floral',
  },
  {
    id: 'realistic', title: 'Realistic Scene', accent: 'var(--c-ink)',
    summary: 'People and everyday moments painted with light, mood and detail.',
    bestFor: 'Story-telling pieces and collectors',
    image: '/artwork/street-vendor-painting-sm.webp', imageAlt: 'Realistic street scene painting example',
    asksPeopleCount: true, galleryCategory: 'realism',
  },
  {
    id: 'interior', title: 'Art for Your Space', accent: 'var(--c-gold-deep)',
    summary: 'A piece planned around a specific wall, room size and colour palette.',
    bestFor: 'Homes, offices, studios and showrooms',
    image: '/artwork/interior-line-art-sm.webp', imageAlt: 'Framed line art in a modern room',
    asksPeopleCount: false, galleryCategory: 'decor',
  },
];

/** Finish options offered in step 1 of the enquiry form. */
export const finishOptions = ['Pencil / graphite', 'Watercolour', 'Painting on canvas', 'Not sure yet, advise me'] as const;
