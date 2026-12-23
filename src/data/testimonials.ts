/**
 * SAMPLE CONTENT: these are placeholders, not real customer reviews.
 * Replace them with genuine words from customers (with their permission),
 * then set `testimonialsAreSamples` to false in src/config/site.ts.
 */
export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  context: string;
};

export const testimonials: Testimonial[] = [
  {
    id: 's1',
    quote:
      'We sent one photo from our engagement and the pencil portrait came out more like us than the photo itself.',
    name: 'Sample customer',
    context: 'Pencil portrait · placeholder review',
  },
  {
    id: 's2',
    quote:
      'The Buddha painting was made in the exact colours of our living room. It is the first thing guests notice.',
    name: 'Sample customer',
    context: 'Spiritual painting · placeholder review',
  },
  {
    id: 's3',
    quote:
      'We asked for a large landscape for our office reception. The size, frame and colours were all agreed before work started.',
    name: 'Sample customer',
    context: 'Landscape on canvas · placeholder review',
  },
];
