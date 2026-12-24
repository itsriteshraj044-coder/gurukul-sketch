/**
 * Vastu Shastra content for the homepage: the painting-by-direction guide and
 * the Vastu consultation services. Edit the wording here; the layout reads it.
 *
 * `art` must be an artwork id from src/data/artworks.ts.
 */

export type VastuDirectionId = 'nw' | 'n' | 'ne' | 'w' | 'e' | 'sw' | 's' | 'se';

export type VastuDirection = {
  id: VastuDirectionId;
  /** Short compass label shown in the grid. */
  short: string;
  name: string;
  /** Traditional Sanskrit name. */
  sanskrit: string;
  element: string;
  /** Ruling deity / energy of the direction. */
  ruler: string;
  bestFor: string;
  paint: string[];
  colours: { name: string; hex: string }[];
  avoid: string;
  art: string;
  /** Short line explaining why the sample artwork suits this wall. */
  artNote: string;
};

/** Listed in the 3 × 3 Vastu Purusha Mandala order (top-left to bottom-right, centre skipped). */
export const vastuDirections: VastuDirection[] = [
  {
    id: 'nw',
    short: 'NW',
    name: 'North-West',
    sanskrit: 'Vayavya',
    element: 'Air',
    ruler: 'Vayu, lord of wind',
    bestFor: 'Support from people, friendships, travel and smooth movement in life.',
    paint: ['Soft florals and leaves', 'Birds in flight', 'Moonlit or airy scenes'],
    colours: [
      { name: 'White', hex: '#f4f2ec' },
      { name: 'Silver grey', hex: '#b9bcc4' },
      { name: 'Cream', hex: '#eee3c8' },
    ],
    avoid: 'Heavy, dark canvases and stormy scenes that feel stuck or still.',
    art: 'blue-leaves-canvas',
    artNote: 'Light, breezy leaves in cool tones keep the air element moving.',
  },
  {
    id: 'n',
    short: 'N',
    name: 'North',
    sanskrit: 'Uttar',
    element: 'Water',
    ruler: 'Kuber, lord of wealth',
    bestFor: 'Wealth, career growth and new opportunities.',
    paint: ['Lotus ponds and lakes', 'Gently flowing water', 'Lush green landscapes'],
    colours: [
      { name: 'Blue', hex: '#1656a8' },
      { name: 'Green', hex: '#4c8a1f' },
      { name: 'Aqua', hex: '#5fb3b3' },
    ],
    avoid: 'Fire, deserts, dry trees or any scene of loss and struggle.',
    art: 'lotus-pond-canvas',
    artNote: 'Still water with blooming lotus invites calm, steady abundance.',
  },
  {
    id: 'ne',
    short: 'NE',
    name: 'North-East',
    sanskrit: 'Ishanya',
    element: 'Water + Divine',
    ruler: 'Ishan, the divine (Shiva)',
    bestFor: 'Peace, prayer, meditation, clarity and good fortune. The most sacred corner.',
    paint: ['Buddha, Shiva and devotional art', 'Rising sun', 'Light, serene compositions'],
    colours: [
      { name: 'White', hex: '#f6f4ee' },
      { name: 'Pale yellow', hex: '#f3df8f' },
      { name: 'Sky blue', hex: '#9cc3e6' },
    ],
    avoid: 'Large, heavy frames, dark colours, wild animals or violent themes.',
    art: 'buddha-lotus-canvas',
    artNote: 'A calm Buddha with lotus is ideal for the puja or meditation corner.',
  },
  {
    id: 'w',
    short: 'W',
    name: 'West',
    sanskrit: 'Pashchim',
    element: 'Space / Water',
    ruler: 'Varun, lord of rain',
    bestFor: 'Gains, fulfilment of efforts, children and creativity.',
    paint: ['Fruit-laden branches', 'Still life showing abundance', 'Soft evening scenes'],
    colours: [
      { name: 'White', hex: '#f4f2ec' },
      { name: 'Grey', hex: '#9a9da6' },
      { name: 'Gold', hex: '#d9a52a' },
    ],
    avoid: 'Bare trees, empty landscapes or sad, lonely figures.',
    art: 'oranges-still-life-watercolour',
    artNote: 'Ripe fruit on the branch is a classic symbol of reward and plenty.',
  },
  {
    id: 'e',
    short: 'E',
    name: 'East',
    sanskrit: 'Purva',
    element: 'Air',
    ruler: 'Surya, the sun',
    bestFor: 'Health, new beginnings, energy and social connections.',
    paint: ['Rising sun and morning light', 'Fresh green hills and villages', 'Seven running horses'],
    colours: [
      { name: 'Fresh green', hex: '#75b83c' },
      { name: 'Light blue', hex: '#9cc3e6' },
      { name: 'Sunrise gold', hex: '#f4be24' },
    ],
    avoid: 'Dark night scenes, sunsets and anything heavy or gloomy.',
    art: 'himalayan-village-watercolour',
    artNote: 'Bright, open hills in fresh greens carry the energy of a new day.',
  },
  {
    id: 'sw',
    short: 'SW',
    name: 'South-West',
    sanskrit: 'Nairutya',
    element: 'Earth',
    ruler: 'Pitru, the ancestors',
    bestFor: 'Stability, strong relationships and family bonds. Ideal for the master bedroom.',
    paint: ['Radha Krishna and loving couples', 'Family portraits', 'Mountains for stability'],
    colours: [
      { name: 'Peach', hex: '#efb48f' },
      { name: 'Beige', hex: '#d8c3a0' },
      { name: 'Earthy brown', hex: '#8a5a3b' },
    ],
    avoid: 'Water, waterfalls or flowing rivers, which are said to drain stability.',
    art: 'radha-krishna-canvas',
    artNote: 'Radha Krishna symbolise devoted love, a favourite for couples’ rooms.',
  },
  {
    id: 's',
    short: 'S',
    name: 'South',
    sanskrit: 'Dakshin',
    element: 'Fire + Earth',
    ruler: 'Yama, lord of dharma',
    bestFor: 'Fame, recognition, confidence and success.',
    paint: ['Ganesha and success symbols', 'Warm red and gold art', 'Running horses or a phoenix'],
    colours: [
      { name: 'Red', hex: '#c94d45' },
      { name: 'Orange', hex: '#d47a16' },
      { name: 'Maroon', hex: '#7c2b2b' },
    ],
    avoid: 'Water paintings, aquariums or blue-dominant canvases.',
    art: 'ganesha-veena-canvas',
    artNote: 'Ganesha in warm reds and gold brings fire energy and auspicious starts.',
  },
  {
    id: 'se',
    short: 'SE',
    name: 'South-East',
    sanskrit: 'Agneya',
    element: 'Fire',
    ruler: 'Agni, lord of fire',
    bestFor: 'Energy, finances, passion and the kitchen.',
    paint: ['Glowing sunsets and warm skies', 'Orange and red florals', 'Radiant, high-energy scenes'],
    colours: [
      { name: 'Orange', hex: '#d47a16' },
      { name: 'Pink', hex: '#e58fa0' },
      { name: 'Red', hex: '#c94d45' },
    ],
    avoid: 'Water, rivers, seascapes and cold blue tones.',
    art: 'calla-lily-sunset-canvas',
    artNote: 'A golden sunset over the valley feeds the fire element of this corner.',
  },
];

/** Quick rules shown under the direction guide. */
export const vastuArtTips = [
  'Hang paintings at eye level, centred on the wall, never leaning on the floor.',
  'Place Lord Ganesha near the entrance, facing into the home.',
  'Avoid art showing war, crying faces, hunting animals, sinking ships or dried trees.',
  'Keep the centre of the home (Brahmasthan) open, light and free of heavy decor.',
  'Choose devotional art for the puja room and NE corner, not for bedrooms.',
  'Replace torn, faded or broken frames: they are believed to hold stagnant energy.',
];

export type VastuService = { title: string; text: string; icon: 'house' | 'building' | 'map' | 'palette' };

export const vastuServices: VastuService[] = [
  { icon: 'house', title: 'Home Vastu', text: 'Room-by-room review of entrance, bedrooms, kitchen and puja room, with simple fixes.' },
  { icon: 'building', title: 'Office & Shop Vastu', text: 'Seating, cash counter and cabin placement for growth, clarity and steady business.' },
  { icon: 'map', title: 'Plot & New Construction', text: 'Layout and floor-plan guidance before you build, so the design starts right.' },
  { icon: 'palette', title: 'Remedies Without Demolition', text: 'Colours, paintings, mirrors and placement changes instead of breaking walls.' },
];
