import type { CategoryId } from './categories';

/**
 * All artwork shown on the site. Images live in /public/artwork.
 * `width` / `height` are the image's pixel size: they reserve space while
 * the image loads (no layout shift) and drive the masonry layout.
 */
export type Artwork = {
  id: string;
  title: string;
  category: CategoryId;
  image: string;
  thumbnail?: string;
  width: number;
  height: number;
  description?: string;
  alt?: string;
  featured?: boolean;
  medium?: string;
};

const files = (name: string) => ({ image: `/artwork/${name}.webp`, thumbnail: `/artwork/${name}-sm.webp` });

export const artworks: Artwork[] = [
  /* ---------- Spiritual & Indian art ---------- */
  {
    id: 'buddha-lotus-canvas', title: 'Buddha with Lotus', category: 'spiritual', ...files('buddha-lotus-canvas'),
    width: 1269, height: 2000, medium: 'Painting on canvas, framed', featured: true,
    description: 'A serene Buddha holding a lotus, set among white lotus blooms in sage green, ochre and cream.',
    alt: 'Framed painting of a calm Buddha holding a white lotus, surrounded by large lotus flowers',
  },
  {
    id: 'radha-krishna-canvas', title: 'Radha Krishna', category: 'spiritual', ...files('radha-krishna-canvas'),
    width: 2000, height: 660, medium: 'Painting on canvas, wide format',
    description: 'Radha and Krishna in vivid blues, oranges and teal, the flute held between them.',
    alt: 'Wide colourful painting of blue Krishna and Radha with eyes closed, Krishna holding a flute',
  },
  {
    id: 'ganesha-veena-canvas', title: 'Ganesha with Veena', category: 'spiritual', ...files('ganesha-veena-canvas'),
    width: 794, height: 2000, medium: 'Painting on canvas, tall format',
    description: 'A graceful, stylised Ganesha playing the veena, in warm reds and golds with his mouse at his feet.',
    alt: 'Tall red painting of a stylised Ganesha playing a veena',
  },
  {
    id: 'woman-contemporary-canvas', title: 'Woman with Jhumka', category: 'spiritual', ...files('woman-contemporary-canvas'),
    width: 1600, height: 2000, medium: 'Painting on canvas',
    description: 'An Indian contemporary portrait: a woman behind her dupatta, with a bindi and a large golden jhumka.',
    alt: 'Bold contemporary painting of an Indian woman peeking from behind a red dupatta, wearing a large gold earring',
  },

  /* ---------- Watercolour ---------- */
  {
    id: 'himalayan-village-watercolour', title: 'Himalayan Village', category: 'watercolour', ...files('himalayan-village-watercolour'),
    width: 2000, height: 1627, medium: 'Watercolour on paper',
    description: 'A hillside home with terraced fields, set against blue mountains.',
    alt: 'Watercolour of a mountain village house with green fields, next to a paint palette and brushes',
  },
  {
    id: 'countryside-cottage-watercolour', title: 'Countryside Cottage', category: 'watercolour', ...files('countryside-cottage-watercolour'),
    width: 2000, height: 1334, medium: 'Watercolour on paper',
    description: 'A quiet cottage with a tiled roof among grass and trees.',
    alt: 'Watercolour painting of a white cottage with a brown tiled roof in green countryside',
  },
  {
    id: 'red-roof-cottage-watercolour', title: 'Red Roof in the Woods', category: 'watercolour', ...files('red-roof-cottage-watercolour'),
    width: 2000, height: 1419, medium: 'Watercolour on paper',
    description: 'A red-roofed house glimpsed through fresh green trees.',
    alt: 'Watercolour of a house with a red roof among green trees, beside a watercolour palette and brushes',
  },
  {
    id: 'pond-house-watercolour', title: 'House by the Pond', category: 'watercolour', ...files('pond-house-watercolour'),
    width: 2000, height: 1392, medium: 'Watercolour on paper',
    description: 'A village house and trees reflected in still water.',
    alt: 'Watercolour of a pink village house under trees, reflected in a pond',
  },
  {
    id: 'oranges-still-life-watercolour', title: 'Oranges on the Branch', category: 'watercolour', ...files('oranges-still-life-watercolour'),
    width: 1598, height: 2000, medium: 'Watercolour on paper',
    description: 'Ripe oranges among glossy leaves, painted fresh and bright.',
    alt: 'Watercolour of bright oranges among green leaves, with a palette and brushes alongside',
  },

  /* ---------- Landscapes on canvas ---------- */
  {
    id: 'mountain-lake-canvas', title: 'Mountain Lake at Sunset', category: 'landscapes', ...files('mountain-lake-canvas'),
    width: 1229, height: 2000, medium: 'Painting on canvas, framed', featured: true,
    description: 'A snow-capped peak and pine forest mirrored in a golden lake.',
    alt: 'Framed painting of a snowy mountain and pine trees reflected in a lake at sunset',
  },
  {
    id: 'calla-lily-sunset-canvas', title: 'Valley of Lilies', category: 'landscapes', ...files('calla-lily-sunset-canvas'),
    width: 1599, height: 2000, medium: 'Painting on canvas',
    description: 'Calla lilies in the foreground of a valley lit by the setting sun.',
    alt: 'Painting of white calla lilies in front of a green valley with the sun setting between hills',
  },

  /* ---------- Floral & botanical ---------- */
  {
    id: 'lotus-pond-canvas', title: 'Lotus Pond', category: 'floral', ...files('lotus-pond-canvas'),
    width: 1335, height: 2000, medium: 'Painting on canvas',
    description: 'Soft pink lotus flowers and leaves rising in muted, misty tones.',
    alt: 'Painting of pink lotus flowers and large leaves in soft grey-green tones',
  },
  {
    id: 'blue-leaves-canvas', title: 'Blue Leaves', category: 'floral', ...files('blue-leaves-canvas'),
    width: 2000, height: 1378, medium: 'Painting on canvas',
    description: 'A branch of deep blue leaves across a pale, brushy background.',
    alt: 'Painting of a branch with blue leaves on a white and light blue background',
  },

  /* ---------- Pencil portraits ---------- */
  {
    id: 'couple-pencil-portrait', title: 'Couple Pencil Portrait', category: 'portraits', ...files('couple-pencil-portrait'),
    width: 1600, height: 2000, medium: 'Graphite on paper', featured: true,
    description: 'A smiling couple drawn from a photograph, with soft graphite shading.',
    alt: 'Pencil portrait of a smiling young couple',
  },

  /* ---------- Realistic scenes ---------- */
  {
    id: 'street-vendor-painting', title: 'The Morning Load', category: 'realism', ...files('street-vendor-painting'),
    width: 1501, height: 2000, medium: 'Painting on canvas',
    description: 'An elderly man pushing a loaded cycle cart through a busy street, painted in hazy morning light.',
    alt: 'Realistic painting of an old man pushing a cycle cart loaded with boxes on a city street',
  },
  {
    id: 'boy-at-doorway-watercolour', title: 'Boy at the Doorway', category: 'realism', ...files('boy-at-doorway-watercolour'),
    width: 2000, height: 2000, medium: 'Watercolour on paper',
    description: 'A boy crouched outside an old doorway, holding a small flower.',
    alt: 'Watercolour of a boy crouching in front of an old wooden doorway, with brushes and paint tubes beside it',
  },

  /* ---------- Art for interiors ---------- */
  {
    id: 'interior-line-art', title: 'Line Art for a Workspace', category: 'decor', ...files('interior-line-art'),
    width: 2000, height: 1500, medium: 'Framed artwork, installed',
    description: 'A black-and-white line art piece framed and hung in a modern room.',
    alt: 'Modern room with a framed black and white line art face on the wall above a desk and sofa',
  },
];

export const artworkById = (id: string): Artwork => {
  const art = artworks.find((x) => x.id === id);
  if (!art) throw new Error(`Unknown artwork id: ${id}`);
  return art;
};
