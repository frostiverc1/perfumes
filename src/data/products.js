// PRIVATE MOCK-UP ONLY. These are other companies' perfumes, names and trademarks.
// Remove or clear them before launch. Notes need checking; descriptions are our own.
// Shop name and prices are placeholders. Prices are in US cents; `extra` is added for the larger size.
export const BRAND = 'Maison Sample';
export const SIZES = [{ ml: 50, extra: 0 }, { ml: 100, extra: 4500 }];
export const money = (cents) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
const p = (slug, name, house, price, line, notes, photo, alt, credit, licence, source) => ({ slug, name, house, price, line, notes, photo, alt, credit, licence, source });
export const PRODUCTS = [
  p("chanel-no-5", "N°5", "Chanel", 13500, "A bright, soapy floral that settles into warm powder. Formal without being heavy.", ["Aldehydes, neroli", "Jasmine, May rose", "Sandalwood, vanilla"],
    "https://upload.wikimedia.org/wikipedia/commons/8/85/CHANEL_No5_parfum.jpg", "A bottle of Chanel N°5 parfum", "arz", "Public domain", "https://commons.wikimedia.org/wiki/File:CHANEL_No5_parfum.jpg"),
  p("coco-mademoiselle", "Coco Mademoiselle", "Chanel", 13000, "Sparkling orange up front, then rose over a clean patchouli. Polished and easy to wear.", ["Orange, bergamot", "Rose, jasmine", "Patchouli, vetiver"],
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Coco_mademoiselle.jpg/960px-Coco_mademoiselle.jpg", "A bottle of Coco Mademoiselle by Chanel", "Brownchl", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:Coco_mademoiselle.jpg"),
  p("miss-dior-cherie", "Miss Dior Chérie", "Dior", 11500, "Sweet and playful, with fruit and caramel against a soft earthy base.", ["Strawberry, mandarin", "Violet, jasmine", "Patchouli, musk"],
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Miss_Dior_Ch%C3%A9rie_bottle.jpg/960px-Miss_Dior_Ch%C3%A9rie_bottle.jpg", "A bottle of Miss Dior Chérie", "Natasha d.H", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Miss_Dior_Ch%C3%A9rie_bottle.jpg"),
  p("eau-sauvage", "Eau Sauvage", "Dior", 10500, "A crisp citrus and herb cologne with a dry mossy finish. A long-standing classic.", ["Lemon, basil", "Jasmine, rosemary", "Vetiver, oakmoss"],
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Eau_Sauvage_Christian_Dior.jpg/960px-Eau_Sauvage_Christian_Dior.jpg", "A bottle of Eau Sauvage by Christian Dior", "Olinone", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Eau_Sauvage_Christian_Dior.jpg"),
  p("shalimar", "Shalimar", "Guerlain", 12500, "Lemony at first, then smoky vanilla and resin. Rich, warm and made for evenings.", ["Bergamot, lemon", "Iris, jasmine", "Vanilla, tonka bean"],
    "https://upload.wikimedia.org/wikipedia/commons/b/b0/Perfume_Shalimar.jpg", "A flacon of Guerlain Shalimar", "Gonna Fly Now", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Perfume_Shalimar.jpg"),
  p("black-opium", "Black Opium", "Yves Saint Laurent", 12000, "Roasted coffee and vanilla with a pale floral centre. Sweet, dense and nocturnal.", ["Pink pepper, pear", "Coffee, orange blossom", "Vanilla, patchouli"],
    "https://upload.wikimedia.org/wikipedia/commons/e/e8/Black_opium.jpg", "A bottle of Black Opium", "Dsuarez04", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Black_opium.jpg"),
  p("acqua-di-gio", "Acqua di Giò", "Giorgio Armani", 9500, "Salt air and citrus over pale woods. Light, fresh and suited to warm days.", ["Bergamot, lime", "Marine notes, rosemary", "Cedar, musk"],
    "https://upload.wikimedia.org/wikipedia/commons/5/54/Acqua_di_Gio.jpg", "A bottle of Acqua di Giò", "Gonna Fly Now", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Acqua_di_Gio.jpg"),
  p("light-blue", "Light Blue", "Dolce & Gabbana", 9000, "Lemon and green apple with a clean woody base. Summery and simple.", ["Sicilian lemon, apple", "Bamboo, white rose", "Cedar, amber"],
    "https://upload.wikimedia.org/wikipedia/commons/d/d9/Light_blue.jpg", "The Light Blue perfume packaging and bottle", "Bruce The Deus", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Light_blue.jpg"),
  p("one-million", "1 Million", "Rabanne", 10000, "Spiced leather and amber behind a minty citrus opening. Loud and confident.", ["Grapefruit, mint", "Cinnamon, rose", "Leather, amber"],
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/2023_Woda_toaletowa_Paco_Rabanne_1_Million.jpg/960px-2023_Woda_toaletowa_Paco_Rabanne_1_Million.jpg", "A bottle of Rabanne 1 Million eau de toilette", "Jacek Halicki", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:2023_Woda_toaletowa_Paco_Rabanne_1_Million.jpg"),
  p("ck-one", "CK One", "Calvin Klein", 7000, "Green tea and citrus, made to be shared. Clean, quiet and everyday.", ["Lemon, pineapple", "Green tea, violet", "Musk, cedar"],
    "https://upload.wikimedia.org/wikipedia/commons/3/31/CK_One.jpg", "A bottle of CK One", "Gonna Fly Now", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:CK_One.jpg"),
];
