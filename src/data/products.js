// Names and numbering follow the client's design. Prices are SAMPLES (US cents) until the client sends real ones.
// `bottle` picks a placeholder photo in src/assets; sizes are still to come from the client.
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

// SAMPLE copy, no ingredient or health claims: replace with the client's approved text before launch.
const soon = (room) => `A new addition for your ${room} routine. More details are on the way.`;
export const DESCRIPTIONS = {
  'sabaudia-deodorant': 'The second step of the Sabaudia ritual. Apply to clean, dry skin and get on with your day.',
  'sabaudia-shampoo': 'The first step of the Sabaudia ritual, made to give underarms their own moment in the shower.',
  'sabaudia-fragrance': 'The finishing step of the Sabaudia ritual: a last touch of scent before you head out.',
  'clarte-bathroom-spray': 'A quick spray to freshen the bathroom, in a bottle you can happily leave on the shelf.',
  'clarte-toilet-drop': 'A few drops in the bowl, a small habit that keeps the bathroom feeling considered.',
  'ortus-vegetable-spray': 'A spray for the kitchen sink, for when vegetables come home from the market.',
  mouthwash: 'A simple rinse to close your morning and evening routine.',
  'clarte-new': soon('bathroom'),
  'ortus-new': soon('kitchen'),
  'oral-care-new': soon('oral care'),
};
