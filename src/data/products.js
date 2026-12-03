// Names and numbering follow the client's design. Prices are SAMPLES (US cents) until the client sends real ones.
// `bottle` picks a placeholder photo in src/assets; descriptions and sizes are still to come from the client.
export const BRAND = 'Notre Secret New York';
export const money = (cents) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);

export const LINES = [
  { slug: 'sabaudia', name: 'Sabaudia', area: 'Body' },
  { slug: 'clarte', name: 'Clarté', area: 'Bathroom' },
  { slug: 'ortus', name: 'Ortus', area: 'Kitchen' },
  { slug: 'oral-care', name: 'Oral Care', area: 'Mouth' },
];

const p = (slug, name, line, price, bottle) => ({ slug, name, line, price, bottle });
export const PRODUCTS = [
  p('sabaudia-deodorant', 'Sabaudia Natural Mineral Deodorant', 'sabaudia', 1800, 'gold'),
  p('sabaudia-shampoo', 'Sabaudia Underarm Shampoo', 'sabaudia', 1600, 'amber'),
  p('sabaudia-fragrance', 'Sabaudia Body Deodorant Fragrance', 'sabaudia', 2400, 'black'),
  p('clarte-bathroom-spray', 'Clarté Bathroom Spray', 'clarte', 1400, 'amber'),
  p('clarte-toilet-drop', 'Clarté Toilet Bowl Drop', 'clarte', 1200, 'black'),
  p('ortus-vegetable-spray', 'Ortus Vegetable Spray', 'ortus', 1300, 'amber'),
  p('mouthwash', 'Mouthwash', 'oral-care', 1500, 'gold'),
  // Placeholders to make ten: rename (slug too) when the client names them.
  p('clarte-new', 'Clarté New Product', 'clarte', 1400, 'gold'),
  p('ortus-new', 'Ortus New Product', 'ortus', 1300, 'black'),
  p('oral-care-new', 'Oral Care New Product', 'oral-care', 1500, 'black'),
];
