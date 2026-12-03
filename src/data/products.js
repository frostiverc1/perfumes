// PLACEHOLDER brand, names, notes and prices.
// Prices are in US cents. `extra` is added for the larger size.
export const BRAND = 'Maison Sample';
export const SIZES = [{ ml: 50, extra: 0 }, { ml: 100, extra: 4500 }];
export const money = (cents) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
const p = (slug, name, price, line, notes, photo, dim, alt, credit) => ({ slug, name, price, line, notes, photo, dim, alt, credit });
export const PRODUCTS = [
  p('dog-rose', 'Dog Rose', 9500, 'Pale petals over a green stem.', ['Green leaf', 'Wild rose', 'Soft musk'], '5/58/Rosa_canina_focus_stacked-20220522-RM-123334.jpg', [5182, 3886], 'A single pale pink dog rose against a dark green ground', 'Ermell'),
  p('lavender', 'Lavender Field', 8500, 'Dry, blue and herbal.', ['Lavender', 'Sage', 'Hay'], '4/43/Hitchin_lavender_fields.jpg', [3438, 2016], 'Rows of flowering lavender running to the horizon', 'DeFacto'),
  p('rosemary', 'Rosemary Oil', 8500, 'Sharp herb over warm wood.', ['Rosemary', 'Pine', 'Cedar'], 'b/b8/Rosemary_Oil_in_a_bottle_and_rosemary_herb.jpg', [4000, 2667], 'An amber dropper bottle among rosemary sprigs', 'formulatehealth'),
  p('clove', 'Clove and Anise', 11000, 'Warm spice for cold evenings.', ['Star anise', 'Clove', 'Cinnamon'], '2/28/Gewuerze_004_2024_08_10.jpg', [4732, 3191], 'Star anise, cinnamon sticks and cloves on white', 'Friedrich Haag'),
  p('lemon', 'Lemon Water', 8000, 'Bright citrus, cold and clear.', ['Lemon', 'Mint', 'White musk'], '5/5a/Lemon_Series_%283047083562%29.jpg', [2048, 1365], 'Two lemon slices in sparkling water', 'THOR'),
  p('blood-orange', 'Blood Orange', 9000, 'Bitter peel and red fruit.', ['Blood orange', 'Neroli', 'Amber'], '2/2c/Blood_orange_slice.jpg', [3376, 1760], 'A wedge of blood orange on a pale ground', 'Rhododendrites'),
  p('shaved-wood', 'Shaved Wood', 12000, 'Fresh curls from a hand plane.', ['Pink pepper', 'Cedar', 'Sandalwood'], '3/35/Japanese_handplane_%28kanna%29_with_wood_shavings.jpg', [2236, 2236], 'A Japanese hand plane among wood shavings', 'Terasaface'),
  p('salt-shore', 'Salt Shore', 9500, 'Wet sand and mineral air.', ['Sea salt', 'Driftwood', 'Ambergris accord'], 'e/e2/Peterborough_%28AU%29%2C_Port_Campbell_National_Park%2C_Worm_Bay_--_2019_--_0863.jpg', [6718, 4479], 'Waves washing over sand below sandstone rocks', 'Dietmar Rabich'),
  p('fern-moss', 'Fern and Moss', 10500, 'The forest floor after rain.', ['Fern', 'Oakmoss', 'Vetiver'], '4/4e/Beech_Forest_%28AU%29%2C_Great_Otway_National_Park%2C_Beauchamp_Falls_--_2019_--_1271.jpg', [6508, 4339], 'A waterfall in a fern forest over mossy rocks', 'Dietmar Rabich'),
  p('heath-honey', 'Heath Honey', 11500, 'Sweet heather and beeswax.', ['Heather', 'Honey', 'Beeswax'], '8/8e/Tongerense_Heide%2C_%28Veluwe%29._30-08-2021._%28actm.%29_21.jpg', [4593, 2584], 'Beehives at the edge of a flowering heath', 'Agnes Monkelbaan'),
];
