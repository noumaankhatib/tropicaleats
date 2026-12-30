// Every string, price and piece of seed data for the Tropical Eats website.
// Edit here first; the pages only lay this out.

/** All imagery routes through this one helper. Swap the files in
 *  public/images (same names) for real photography, or point IMAGE_BASE at a CDN. */
const IMAGE_BASE = '/images'
export const img = (name: string) => `${IMAGE_BASE}/${name}.webp`

export const brand = {
  name: 'Tropical Eats',
  word: 'Tropical',
  sub: 'Eats',
  tagline: 'Fresh Alphonso mangoes from our farms in Ratnagiri and Raigad',
  place: 'Ratnagiri and Raigad, Maharashtra',
  email: 'care@tropicaleats.in',
  phone: '+91 00000 00000',
  founded: 1985,
}

export type Currency = 'INR'
export const currencies: { id: Currency; symbol: string; label: string; rate: number }[] = [
  { id: 'INR', symbol: '₹', label: 'Prices in Indian rupees', rate: 1 },
]

export const nav = [
  { to: '/', label: 'Home', note: 'Back to the farm' },
  { to: '/shop', label: 'Shop', note: 'All products' },
  { to: '/partner', label: 'Become a Partner', note: 'Stock our products' },
  { to: '/gifting', label: 'Gifting', note: 'Hampers and gift boxes' },
  { to: '/farm', label: 'Farm visit', note: 'Our roots. Our journey.' },
]

export const partner = {
  eyebrow: 'Become a Partner',
  title: 'Bring Tropical Eats to your shelves',
  intro: 'We work with stores, cafes, hotels and distributors who want Alphonso mango products from Maharashtra.',
  body: 'We supply fresh Alphonso mangoes, mango pulp and other fruit products from our farms. Write to us with your business name, your city and the products you need. We will share our trade price list and delivery options.',
  cta: 'Write to us',
}

export const gifting = {
  eyebrow: 'Gifting',
  title: 'Gift a taste of the tropics',
  intro: 'Fresh Alphonso mangoes, mango pulp and fruit products packed as a gift for family, friends and clients.',
  body: 'Gift boxes are packed by hand at the farm. Add a note for the person you are gifting, and we will send it with your order.',
  cta: 'See all products',
}

export type Category = 'Pesto' | 'Preserves' | 'Citrus' | 'Mango' | 'MangoPulp' | 'FreezeDried' | 'FruitJam' | 'FruitJuice' | 'Coconut' | 'GiftBoxes'
export const categories: { id: Category; title: string; blurb: string; image: string; tint: string; soon?: boolean }[] = [
  { id: 'Mango', title: 'Fresh Alphonso Mangoes', blurb: 'Hand-picked Alphonso from our orchards.', image: 'te-mango-crate', tint: '#f7c873' },
  { id: 'MangoPulp', title: 'Mango Pulp', blurb: 'Smooth, 100% natural pulp.', image: 'te-mango-pulp-arrangement', tint: '#f5a95c' },
  { id: 'FruitJuice', title: 'Fruit Juices', blurb: 'Alphonso mango juice, 100% natural.', image: 'te-mango-juice', tint: '#fbe08a', soon: true },
  { id: 'FruitJam', title: 'Jams', blurb: 'Mixed fruit jam made with real fruits.', image: 'te-mixed-fruit-jam', tint: '#efa9b6', soon: true },
  { id: 'FreezeDried', title: 'Freeze-Dried Fruits', blurb: 'Light, crunchy mixed tropical fruits.', image: 'te-freeze-dried-fruits-pouch', tint: '#cfe2b0', soon: true },
  { id: 'Coconut', title: 'Coconut Products', blurb: 'Coconut oil, cream and desiccated coconut.', image: 'te-coconut-collection', tint: '#c6e0cc', soon: true },
  { id: 'GiftBoxes', title: 'Gift Boxes', blurb: 'Mango, coconut and fruit treats in one box.', image: 'te-mixed-fruit-jam', tint: '#eec3a8', soon: true },
]

export type Size = { id: string; label: string; price: number }
/** The artwork of a product: its cut-out image and names. */
export type ProductArt = {
  slug: string
  name: string
  kind: string
  image: string
  /** Width / height of the cut-out image. */
  aspect: number
  /** Where the printed name sits on the jar label (percent from the top). */
  label?: { y: number; color: string }
}
export type Product = ProductArt & {
  category: Category
  /** Label colour, used for tiles behind the jar. */
  tint: string
  /** Text colour that passes AA on the tint. */
  tintInk: string
  ring: string
  sizes: Size[]
  short: string
  description: string
  ingredients: string
  pairings: string[]
  badges: string[]
  season: string
  recipes: string[]
}

export const products: Product[] = [
  {
    slug: 'fresh-alphonso-mangoes',
    aspect: 1.495,
    name: 'Fresh Alphonso Mangoes',
    kind: 'Fresh mangoes',
    category: 'Mango',
    image: 'te-mango-crate',
    tint: '#f2c14e',
    tintInk: '#5a3000',
    ring: 'FRESH ALPHONSO MANGOES · HAND-PICKED · ',
    sizes: [
      { id: '1dozen', label: '1 dozen (about 2.5 kg)', price: 999 },
      { id: '2dozen', label: '2 dozen (about 5 kg)', price: 1890 },
    ],
    short: 'Hand-picked Alphonso mangoes from our orchards.',
    description:
      'Our Alphonso mangoes are hand-picked from our orchards in Ratnagiri and Raigad at peak ripeness. Each crate holds fruit with a deep golden colour, a rich aroma and a sweet, soft pulp. We pick to order and pack with care, so the fruit reaches you fresh.',
    ingredients: 'Fresh Alphonso mangoes. Nothing else.',
    pairings: ['Eat fresh', 'Mango milkshake', 'Fruit bowls'],
    badges: ['In season', 'Hand-picked'],
    season: 'April to June',
    recipes: [],
  },
  {
    slug: 'a1-fresh-alphonso-mangoes-premium',
    aspect: 1.5,
    name: 'A1 Fresh Alphonso Mangoes (Premium)',
    kind: 'Premium Alphonso mangoes',
    category: 'Mango',
    image: 'te-mango-crate-a1',
    tint: '#e9a23b',
    tintInk: '#5a3000',
    ring: 'A1 ALPHONSO MANGOES · PREMIUM · ',
    sizes: [{ id: 'premium', label: 'Premium box', price: 1999 }],
    short: 'Our best Alphonso mangoes, hand-picked and graded A1.',
    description:
      'Our A1 grade Alphonso mangoes are the best fruit from our orchards. Each mango is hand-picked, checked and packed with care. The fruit has a deep golden colour, a strong aroma and a sweet, soft pulp. This is our premium selection for gifting and special occasions.',
    ingredients: 'Fresh Alphonso mangoes. Nothing else.',
    pairings: ['Eat fresh', 'Gifting', 'Fruit bowls'],
    badges: ['Premium', 'A1 grade'],
    season: 'April to June',
    recipes: [],
  },
  {
    slug: 'a2-fresh-alphonso-mangoes-classic',
    aspect: 1.5,
    name: 'A2 Fresh Alphonso Mangoes (Classic)',
    kind: 'Classic Alphonso mangoes',
    category: 'Mango',
    image: 'te-mango-crate-a2',
    tint: '#f7d488',
    tintInk: '#5a3000',
    ring: 'A2 ALPHONSO MANGOES · CLASSIC · ',
    sizes: [{ id: 'classic', label: 'Classic box', price: 1299 }],
    short: 'Classic Alphonso mangoes from our orchards.',
    description:
      'Our A2 grade Alphonso mangoes are hand-picked from our orchards in Ratnagiri and Raigad. The fruit has a golden colour, a rich aroma and a sweet, soft pulp. This classic selection is a good choice for everyday family use.',
    ingredients: 'Fresh Alphonso mangoes. Nothing else.',
    pairings: ['Eat fresh', 'Mango milkshake', 'Fruit bowls'],
    badges: ['Classic', 'Hand-picked'],
    season: 'April to June',
    recipes: [],
  },
  {
    slug: 'a3-fresh-alphonso-mangoes-value',
    aspect: 1.5,
    name: 'A3 Fresh Alphonso Mangoes (Value)',
    kind: 'Value Alphonso mangoes',
    category: 'Mango',
    image: 'te-mango-crate-a3',
    tint: '#fbe6bf',
    tintInk: '#5a3000',
    ring: 'A3 ALPHONSO MANGOES · VALUE · ',
    sizes: [{ id: 'value', label: 'Value box', price: 999 }],
    short: 'Value Alphonso mangoes from our orchards.',
    description:
      'Our A3 grade Alphonso mangoes are hand-picked from our orchards in Ratnagiri and Raigad. The fruit has a golden colour, a rich aroma and a sweet, soft pulp. This value selection is a good choice for small families and everyday use.',
    ingredients: 'Fresh Alphonso mangoes. Nothing else.',
    pairings: ['Eat fresh', 'Mango milkshake', 'Fruit bowls'],
    badges: ['Value', 'Hand-picked'],
    season: 'April to June',
    recipes: [],
  },
  {
    slug: 'alphonso-mango-pulp',
    aspect: 1.146,
    name: 'Alphonso Mangoes Pulp',
    kind: 'Mango pulp',
    category: 'MangoPulp',
    image: 'te-mango-pulp-arrangement',
    tint: '#f59b4b',
    tintInk: '#5a3000',
    ring: 'ALPHONSO MANGO PULP · 100% NATURAL · ',
    sizes: [
      { id: '1kg', label: '1 kg jar', price: 499 },
      { id: '2x1kg', label: 'Two jars', price: 949 },
    ],
    short: 'Smooth, 100% natural Alphonso mango pulp.',
    description:
      'Our Alphonso mango pulp is made from ripe mangoes picked from our orchards. The fruit is pressed into a smooth, rich pulp with no added colour or preservative. Use it for milkshakes, ice cream, smoothies or desserts any time of year.',
    ingredients: 'Alphonso mango pulp 100%.',
    pairings: ['Mango milkshake', 'Ice cream', 'Smoothies'],
    badges: ['100% natural', 'No preservatives'],
    season: 'Available all year',
    recipes: [],
  },
]

/** The hero carousel. The artwork carries its own label text, so no CSS label. */
export type HeroItem = ProductArt & { ring: string; /** Size factor, for wide artwork like crates. */ scale?: number }
export const heroItems: HeroItem[] = [
  { slug: 'te-mango-crate', name: 'Fresh Alphonso Mangoes', kind: 'Hand-picked from our farms', image: 'te-mango-crate', aspect: 1.495, scale: 0.45, ring: 'FRESH ALPHONSO MANGOES · HAND-PICKED · ' },
  { slug: 'te-mango-pulp', name: 'Alphonso Mango Pulp', kind: '100% natural mango pulp', image: 'te-mango-pulp', aspect: 0.638, ring: 'ALPHONSO MANGO PULP · 100% NATURAL · ' },
  { slug: 'te-mango-juice', name: 'Alphonso Mango Juice', kind: '100% natural mango juice', image: 'te-mango-juice', aspect: 0.382, ring: 'ALPHONSO MANGO JUICE · 100% NATURAL · ' },
  { slug: 'te-mango-jam', name: 'Alphonso Mango Jam', kind: 'Made with real mangoes', image: 'te-mango-jam', aspect: 0.676, ring: 'ALPHONSO MANGO JAM · REAL MANGOES · ' },
  { slug: 'te-freeze-dried-mango', name: 'Freeze Dried Mangoes', kind: 'Light and crunchy', image: 'te-freeze-dried-mango', aspect: 0.743, ring: 'FREEZE DRIED MANGOES · 100% REAL MANGO · ' },
  { slug: 'te-mixed-fruit-jam', name: 'Mixed Fruit Jam', kind: 'Made with real fruits', image: 'te-mixed-fruit-jam', aspect: 0.679, ring: 'MIXED FRUIT JAM · REAL FRUITS · ' },
  { slug: 'te-coconut-cream', name: 'Coconut Cream', kind: 'Rich and creamy', image: 'te-coconut-cream', aspect: 0.69, ring: 'COCONUT CREAM · RICH & CREAMY · ' },
  { slug: 'te-coconut-milk', name: 'Coconut Milk', kind: 'Rich and creamy', image: 'te-coconut-milk', aspect: 0.407, ring: 'COCONUT MILK · RICH & CREAMY · ' },
]

export type Course = 'Starter' | 'Main' | 'Sweet'
export type Recipe = {
  slug: string
  title: string
  image: string
  course: Course
  minutes: number
  serves: number
  intro: string
  products: string[]
  ingredients: string[]
  steps: string[]
}

export const recipes: Recipe[] = [
  {
    slug: 'pistachio-trofie',
    title: 'Trofie with Smeraldo and lemon',
    image: 'r-pasta',
    course: 'Main',
    minutes: 20,
    serves: 4,
    intro: 'The supper we make when the pistachio harvest is in and nobody wants to cook.',
    products: ['smeraldo'],
    ingredients: ['400 g trofie or other short pasta', '1 jar Smeraldo pistachio pesto', '1 unwaxed lemon', 'A handful of shelled pistachios', 'Olive oil and sea salt'],
    steps: [
      'Cook the pasta in well-salted water until just tender. Keep a cup of the cooking water.',
      'Spoon the pesto into a warm bowl and loosen it with three tablespoons of the pasta water.',
      'Drain the pasta, toss it through the pesto and add more water until it coats every piece.',
      'Finish with lemon zest, crushed pistachios and a thread of olive oil.',
    ],
  },
  {
    slug: 'fig-ricotta-crostini',
    title: 'Ricotta crostini with figs and walnuts',
    image: 'r-crostini',
    course: 'Starter',
    minutes: 10,
    serves: 6,
    intro: 'Five minutes, one jar, and the aperitivo is ready.',
    products: ['fichi-e-noci'],
    ingredients: ['1 small sourdough loaf', '250 g fresh ricotta', '½ jar Fichi e Noci', 'A few walnuts', 'Thyme and black pepper'],
    steps: [
      'Slice the bread thinly and toast it until golden at the edges.',
      'Spread each slice with ricotta and season with pepper.',
      'Top with a spoonful of fig preserve, a broken walnut and a few thyme leaves.',
    ],
  },
  {
    slug: 'orange-olive-oil-cake',
    title: 'Olive oil cake with marmalade glaze',
    image: 'r-cake',
    course: 'Sweet',
    minutes: 60,
    serves: 8,
    intro: 'A moist, plain cake that lets the oranges speak. It keeps for days under a cloth.',
    products: ['arance-a-fette', 'citrus-crate'],
    ingredients: ['3 eggs', '200 g sugar', '160 ml extra virgin olive oil', 'Zest and juice of 2 oranges', '220 g flour', '2 tsp baking powder', '½ jar Arance a Fette'],
    steps: [
      'Heat the oven to 175°C and line a 22 cm tin.',
      'Whisk the eggs and sugar until pale, then pour in the oil slowly while whisking.',
      'Add the zest and juice, then fold in the flour and baking powder.',
      'Bake for 40 minutes, until a skewer comes out clean.',
      'Warm the marmalade with a spoon of water and lay the slices over the warm cake.',
    ],
  },
  {
    slug: 'pesto-rosso-bruschetta',
    title: 'Bruschetta with Pesto Rosso and burrata',
    image: 'r-bruschetta',
    course: 'Starter',
    minutes: 15,
    serves: 4,
    intro: 'Grilled bread, a red jar and a soft cheese: the whole of August on a plate.',
    products: ['pesto-rosso'],
    ingredients: ['4 thick slices of country bread', '1 clove garlic', '½ jar Pesto Rosso', '1 burrata', 'Basil leaves and olive oil'],
    steps: [
      'Grill the bread until charred in places and rub it with the cut garlic.',
      'Spread a generous layer of Pesto Rosso over each slice.',
      'Tear the burrata over the top, add basil and finish with olive oil and salt.',
    ],
  },
  {
    slug: 'mulberry-crostata',
    title: 'Black mulberry crostata',
    image: 'r-tart',
    course: 'Sweet',
    minutes: 75,
    serves: 8,
    intro: 'Every Sunday in June. The lattice does not need to be neat.',
    products: ['gelsi-neri'],
    ingredients: ['300 g flour', '150 g cold butter', '100 g sugar', '1 egg and 1 yolk', 'Zest of 1 lemon', '1 jar Gelsi Neri'],
    steps: [
      'Rub the butter into the flour and sugar, then bind with the egg, yolk and lemon zest. Chill for 30 minutes.',
      'Roll two thirds of the pastry into a 24 cm tin and spread the jam over it.',
      'Cut the rest into strips and lay a loose lattice on top.',
      'Bake at 180°C for 35 minutes, until golden. Cool before slicing.',
    ],
  },
]

export const home = {
  ringFallback: 'IN FORMA DI CONSERVA · ',
  discover: 'Discover the product',
  scroll: 'Scroll to discover',
  statement: {
    eyebrow: 'Since 1985',
    lead: 'Welcome to Tropical Eats — where tradition meets excellence in mango cultivation.',
    accent: '',
    body: 'As one of Maharashtra’s largest producers of Alphonso, we take pride in quality, innovation, and sustainability.',
  },
  bestsellers: { eyebrow: 'LOVED BY MANY', title: 'The favourites never stay on the shelf.', cta: 'See all products' },
  larder: [
    { name: 'Fresh Alphonso Mango', image: 'te-mango-crate', tint: '#fbe3b8', price: '₹999', soon: false },
    { name: 'Fresh Pulps', image: 'te-mango-pulp', tint: '#fbdcab', price: '₹499', soon: false },
  ] as { name: string; image: string; tint: string; price?: string; soon?: boolean }[],
  categories: { eyebrow: 'EXPLORE OUR COLLECTION', title: 'Goodness comes in many forms.' },
  story: {
    eyebrow: 'Our farm',
    title: 'It began with a piece of Ratnagiri',
    body: 'Our story began on a small family farm in Ratnagiri. Our founder, Late Mr. Kamal Kasam Kazi, started this journey with a simple dream and a lot of hard work. What began as a small family business grew into a legacy that we proudly carry forward today, staying true to our roots and the values he left behind.',
    highlight: 'Mr. Kamal Kasam Kazi',
    cta: 'Read our story',
  },
  recipes: { eyebrow: 'In the kitchen', title: 'What to make with a jar', cta: 'All recipes' },
  promises: [
    { title: 'Grown in our farms', body: 'Our own orchards, our own harvest.' },
    { title: 'Picked with care', body: 'Every mango handled with care.' },
    { title: 'Naturally ripened', body: 'Traditional straw-ripening methods.' },
    { title: 'Delivered to your door', body: 'From our orchards to your home.' },
  ],
}

export const farm = {
  eyebrow: 'Our roots. Our journey.',
  title: 'From one family farm to 600+ acres of Alphonso orchards.',
  intro:
    'Our journey began in 1985 with a small family farm in Ratnagiri. Today, we care for 12 farms across Ratnagiri and Raigad, with more than 22,000 mango trees. Through every season, we stay connected to our roots and the land that started it all.',
  timelineEyebrow: 'Our journey',
  timeline: [
    { year: '1985', title: 'A dream takes root', body: 'Our founder, Late Mr. Kamal Kasam Kazi, started the business with a single family farm in Ratnagiri. His hard work and vision laid the foundation for our journey.' },
    { year: '2000', title: 'Growing in Ratnagiri', body: 'Our farming operations expanded in Ratnagiri, taking our farmland to 70 acres.' },
    { year: '2005', title: 'A new home in Raigad', body: 'We expanded to Chordhe village in Raigad, establishing a 157-acre farm with 9,000 mango trees.' },
    { year: '2010', title: 'Expanding across Murud Janjira', body: 'Our journey in Raigad continued, with our farms in the Murud Janjira region growing to more than 300 acres.' },
    { year: '2013', title: 'Strengthening our roots', body: 'We added two more 20-acre farms in Ratnagiri, further expanding our presence in the region.' },
    { year: '2019', title: 'Taking our mangoes further', body: 'We launched Westmango Agro Export, opening new markets for our mangoes and taking the taste of the Konkan to customers abroad.' },
    { year: 'Today', title: 'Tropical Eats comes home', body: 'With Tropical Eats, we bring our farm produce closer to customers through a direct-to-home model. Our farming operations now span 12 farms, over 600 acres and more than 22,000 mango trees across two districts.' },
  ],
  stats: [
    { value: '40+', label: 'Years of Farming' },
    { value: '22,000+', label: 'Mango Trees' },
    { value: '600+', label: 'Acres of Farmland' },
    { value: '0', label: 'synthetic sprays' },
  ],
  seasonsTitle: 'A year in our orchards',
  seasonsIntro:
    'Every month brings a new stage in the life of our mango trees. From the first flowers to the final harvest, our farms follow the natural rhythm of the Alphonso season.',
  seasons: [
    { month: 'January', text: 'Flowering continues and young fruit begins to form.' },
    { month: 'February', text: 'Flowering winds down and small mangoes develop.' },
    { month: 'March', text: 'Mangoes grow and early harvest preparations begin.' },
    { month: 'April', text: 'Alphonso harvest begins and mangoes are handpicked.' },
    { month: 'May', text: 'Peak harvesting, natural ripening and packing.' },
    { month: 'June', text: 'Harvest season comes to an end and monsoon begins.' },
    { month: 'July', text: 'Monsoon rains nourish the orchards.' },
    { month: 'August', text: 'Tree care and orchard maintenance continue.' },
    { month: 'September', text: 'New flowering season begins.' },
    { month: 'October', text: 'Flowering continues and trees are monitored.' },
    { month: 'November', text: 'Flower buds and blossoms develop across the orchards.' },
    { month: 'December', text: 'Flowering continues and early fruit begins to set.' },
  ],
  seasonDatesTitle: 'The important dates',
  seasonDates: [
    { when: '1 March', what: 'Pre-orders open' },
    { when: '20 March onwards', what: 'Expected deliveries begin' },
    { when: 'Mid-April to mid-May', what: 'Peak Alphonso season' },
  ],
  seasonClosing: 'A short season, a lot of care, and a taste worth waiting for.',
  kitchenTitle: 'The farmhouse kitchen',
  kitchenBody:
    'Our kitchen is a converted olive store at the bottom of the hill. We cook in copper pans, sixty jars at a time, and label every batch with the day it was made. Visitors are welcome on Saturday mornings from April to October.',
  visitCta: 'Write to arrange a visit',
}

export const recipesPage = {
  eyebrow: 'Recipes',
  title: 'Cook with a jar',
  intro: 'Simple dishes from the farmhouse table, each built around something from the larder.',
  empty: 'No recipes in this course yet.',
}

export const shop = {
  eyebrow: 'FROM OUR FARMS TO YOUR TABLE',
  title: 'Everything from the hill',
  intro: 'Explore the flavours of our farms, from freshly harvested mangoes to smooth mango pulp, refreshing juices and delicious fruit preserves. Every product brings a taste of nature closer to home.',
  searchLabel: 'Search the shop',
  searchPlaceholder: 'Search mangoes, pulp, juice, jams…',
  all: 'Everything',
  sortLabel: 'Sort by',
  sorts: [
    { id: 'featured', label: 'Featured' },
    { id: 'price-asc', label: 'Price, low to high' },
    { id: 'price-desc', label: 'Price, high to low' },
    { id: 'name', label: 'Name' },
  ],
  empty: { title: 'Nothing on this shelf', body: 'Try another word or clear the filters.', cta: 'Clear filters' },
  stockError: 'We could not check stock just now. Everything is shown as available.',
}

export const productPage = {
  add: 'Add to bag',
  added: 'Added to bag',
  soldOut: 'Sold out',
  lowStock: (n: number) => `Only ${n} left this batch`,
  inStock: 'In stock, ships in 2 days',
  checking: 'Checking stock…',
  sizes: 'Size',
  quantity: 'Quantity',
  ingredients: 'Ingredients',
  pairings: 'Good with',
  recipes: 'Cook with it',
  related: 'From the same shelf',
  notFound: 'We could not find that jar.',
}

export const bag = {
  title: 'Your bag',
  empty: { title: 'Your bag is empty', body: 'Our farms are full of mangoes, though.', cta: 'Visit the shop' },
  summary: 'Order summary',
  subtotal: 'Subtotal',
  shipping: 'Delivery',
  discount: 'Discount',
  total: 'Total',
  free: 'Free',
  freeOver: 2000,
  freeNote: (left: string) => `Add ${left} more for free delivery`,
  freeDone: 'You have free delivery',
  promoLabel: 'Promo code',
  promoHint: 'Try TROPICAL10',
  promoApply: 'Apply',
  shippingOptions: [
    { id: 'standard', label: 'Standard, 3–5 days', price: 99 },
    { id: 'express', label: 'Express, 1–2 days', price: 199 },
    { id: 'pickup', label: 'Collect at the farm', price: 0 },
  ],
  detailsTitle: 'Delivery details',
  fields: { name: 'Full name', email: 'Email', address: 'Street address', city: 'Town or city', postcode: 'PIN code', country: 'Country', note: 'Gift note (optional)' },
  countries: ['India', 'United Arab Emirates', 'Singapore', 'United Kingdom', 'United States', 'Canada', 'Australia'],
  place: 'Place order',
  demo: 'This is a demo checkout. No payment is taken.',
}

export const order = {
  title: 'Thank you!',
  body: 'Your order is in. We will pack it by hand at the farm and email you when it is on its way.',
  reference: 'Order reference',
  missing: 'We could not find that order on this device.',
  again: 'Keep browsing',
  history: 'Earlier orders on this device',
}

export const footer = {
  newsletterTitle: 'News from our farms',
  newsletterBody: 'One email a season: what is ripe, what is new in the shop, and news from our orchards.',
  newsletterPlaceholder: 'Your email',
  newsletterCta: 'Subscribe',
  newsletterDone: 'Thank you. We will write again when the next season starts.',
  columns: [
    { title: 'Shop', links: [{ to: '/shop', label: 'All products' }, { to: '/shop?c=Mango', label: 'Fresh Alphonso Mangoes' }, { to: '/shop?c=MangoPulp', label: 'Mango Pulp' }] },
    { title: 'Tropical Eats', links: [{ to: '/farm', label: 'Our story' }, { to: '/partner', label: 'Become a Partner' }, { to: '/gifting', label: 'Gifting' }] },
    { title: 'Help', links: [{ to: '/bag', label: 'Your bag' }] },
  ],
  legal: '© 2026 Tropical Eats. All rights reserved.',
}

export const notFound = {
  eyebrow: '404',
  title: 'This path leads out of the orchard',
  body: 'The page you were looking for is not here.',
  cta: 'Back to the farm',
}
