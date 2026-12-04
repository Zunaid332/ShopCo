import { PLACEHOLDER, resolveImage } from '../lib/images';

// bundled photo in src/assets/img, by file name without .webp
const img = (name) => resolveImage(`asset:${name}.webp`);

export const SIZES = ['XX-Small', 'X-Small', 'Small', 'Medium', 'Large', 'X-Large', 'XX-Large', '3X-Large', '4X-Large'];

// Filter swatches, exact hex values from the Figma "Colors" filter
export const FILTER_COLORS = [
  { name: 'Green', hex: '#00C12B' },
  { name: 'Red', hex: '#F50606' },
  { name: 'Yellow', hex: '#F5DD06' },
  { name: 'Orange', hex: '#F57906' },
  { name: 'Cyan', hex: '#06CAF5' },
  { name: 'Blue', hex: '#063AF5' },
  { name: 'Purple', hex: '#7D06F5' },
  { name: 'Pink', hex: '#F506A4' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Black', hex: '#000000' },
];

export const TYPES = [
  { id: 't-shirts', label: 'T-shirts' },
  { id: 'shirts', label: 'Shirts' },
  { id: 'polos', label: 'Polos' },
];

export const DRESS_STYLES = ['Casual', 'Formal', 'Party', 'Gym'];

const STANDARD_SIZES = ['Small', 'Medium', 'Large', 'X-Large'];

// Prices are in Taka (BDT). `colors` are the swatches on the product page. The main `images` show the
// first colour; every other colour needs its own `images`, or it is shown as "Not available".
// `filterColors` are the shop filter colours the product should appear under.
export const products = [
  {
    id: 'black-graphic-t-shirt',
    name: 'Black Graphic T-shirt',
    type: 't-shirts', style: 'Casual',
    price: 950, oldPrice: null, rating: 4.5,
    images: [img('p-rickshaw')],
    colors: [
      { name: 'Black', hex: '#1A1A1A' },
      { name: 'Bottle Green', hex: '#1F4D3A', images: [img('p-rickshaw-bottle-green')] },
      { name: 'Maroon', hex: '#5C1F2A', images: [img('p-rickshaw-maroon')] },
    ],
    filterColors: ['Black'],
    sizes: STANDARD_SIZES,
    description: 'A soft cotton t-shirt with a colourful front print. Regular fit, easy to wear every day.',
  },
  {
    id: 'white-printed-shirt',
    name: 'White Printed Shirt',
    type: 'shirts', style: 'Formal',
    price: 2400, oldPrice: 3000, rating: 3.5,
    images: [img('p-jamdani')],
    colors: [{ name: 'White', hex: '#F4F2EE' }, { name: 'Sky', hex: '#BFD3E6' }, { name: 'Grey', hex: '#8E8E8E' }],
    filterColors: ['White'],
    sizes: STANDARD_SIZES,
    description: 'A crisp long-sleeve cotton shirt with a small all-over print. Light and breathable, smart enough for the office.',
  },
  {
    id: 'check-shirt',
    name: 'Check Shirt',
    type: 'shirts', style: 'Casual',
    price: 1800, oldPrice: null, rating: 4.5,
    images: [img('p-gamcha')],
    colors: [{ name: 'Red', hex: '#B3262E' }, { name: 'Green', hex: '#2E5E3E' }, { name: 'Blue', hex: '#2D4C7A' }],
    filterColors: ['Red', 'Green'],
    sizes: STANDARD_SIZES,
    description: 'A relaxed long-sleeve shirt in red, green and white checks. Soft cotton, button-down front.',
  },
  {
    id: 'orange-contrast-t-shirt',
    name: 'Orange Contrast T-shirt',
    type: 't-shirts', style: 'Casual',
    price: 1300, oldPrice: 1850, rating: 4.5,
    images: [img('p-kantha')],
    colors: [
      { name: 'Burnt Orange', hex: '#C8561F' },
      { name: 'Black', hex: '#1A1A1A', images: [img('p-kantha-black')] },
      { name: 'Indigo', hex: '#2B3A67', images: [img('p-kantha-indigo')] },
    ],
    filterColors: ['Orange', 'Black'],
    sizes: STANDARD_SIZES,
    description: 'An orange cotton t-shirt with black contrast sleeves and small embroidered details.',
  },
  {
    id: 'striped-shirt',
    name: 'Striped Shirt',
    type: 'shirts', style: 'Formal',
    price: 2120, oldPrice: 2650, rating: 5.0,
    images: [img('p-khadi')],
    colors: [{ name: 'Sage', hex: '#8FA587' }, { name: 'Cream', hex: '#E9E2D0' }, { name: 'Navy', hex: '#26324D' }],
    filterColors: ['Green', 'White'],
    sizes: STANDARD_SIZES,
    description: 'A light cotton shirt with fine vertical stripes. Gets softer with every wash.',
  },
  {
    id: 'orange-graphic-t-shirt',
    name: 'Orange Graphic T-shirt',
    type: 't-shirts', style: 'Gym',
    price: 1450, oldPrice: null, rating: 4.0,
    images: [img('p-tiger')],
    colors: [{ name: 'Orange', hex: '#E5732A' }, { name: 'Black', hex: '#1A1A1A' }, { name: 'White', hex: '#F4F2EE' }],
    filterColors: ['Orange'],
    sizes: STANDARD_SIZES,
    description: 'A bold graphic print on heavyweight combed cotton. Regular fit.',
  },
  {
    id: 'green-t-shirt',
    name: 'Green T-shirt',
    type: 't-shirts', style: 'Casual',
    price: 800, oldPrice: null, rating: 3.0,
    images: [img('p-shapla')],
    colors: [
      { name: 'Bottle Green', hex: '#1F4D3A' },
      { name: 'Black', hex: '#1A1A1A', images: [img('p-shapla-black')] },
      { name: 'White', hex: '#F4F2EE' },
    ],
    filterColors: ['Green'],
    sizes: STANDARD_SIZES,
    description: 'A dark green t-shirt with a small minimal line print on the chest.',
  },
  {
    id: 'blue-printed-shirt',
    name: 'Blue Printed Shirt',
    type: 'shirts', style: 'Party',
    price: 2100, oldPrice: null, rating: 4.5,
    images: [img('p-blockprint')],
    colors: [
      { name: 'Indigo', hex: '#22386B' },
      { name: 'Rust', hex: '#9A4A2A', images: [img('p-blockprint-rust')] },
      { name: 'Black', hex: '#1A1A1A', images: [img('p-blockprint-black')] },
    ],
    filterColors: ['Blue'],
    sizes: STANDARD_SIZES,
    description: 'An indigo cotton shirt with an all-over floral print. Long sleeves, regular fit.',
  },
  {
    id: 'olive-graphic-t-shirt',
    name: 'Olive Graphic T-shirt',
    type: 't-shirts', style: 'Casual',
    price: 1560, oldPrice: 2600, rating: 4.5,
    images: [img('p-alpona'), img('p-alpona-back'), img('p-alpona-model')],
    colors: [
      { name: 'Olive', hex: '#4F4631' },
      { name: 'Pine', hex: '#314F4A', images: [img('p-alpona-pine'), img('p-alpona-back-pine'), img('p-alpona-model-pine')] },
      { name: 'Navy', hex: '#31344F', images: [img('p-alpona-navy'), img('p-alpona-back-navy'), img('p-alpona-model-navy')] },
    ],
    filterColors: ['Green'],
    sizes: STANDARD_SIZES,
    description: 'This graphic t-shirt is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and style.',
  },
  {
    id: 'teal-polo',
    name: 'Teal Polo',
    type: 'polos', style: 'Casual',
    price: 1940, oldPrice: 2420, rating: 4.0,
    images: [img('p-polo-kantha')],
    colors: [
      { name: 'Teal', hex: '#1F6A80' },
      { name: 'White', hex: '#F4F2EE', images: [img('p-polo-kantha-white')] },
      { name: 'Navy', hex: '#26324D', images: [img('p-polo-kantha-navy')] },
    ],
    filterColors: ['Cyan', 'White'],
    sizes: STANDARD_SIZES,
    description: 'A piqué cotton polo with a contrast white collar and cuffs.',
  },
  {
    id: 'white-graphic-t-shirt',
    name: 'White Graphic T-shirt',
    type: 't-shirts', style: 'Party',
    price: 1450, oldPrice: null, rating: 3.5,
    images: [img('p-boishakh')],
    colors: [{ name: 'White', hex: '#F4F2EE' }, { name: 'Red', hex: '#B3262E' }, { name: 'Black', hex: '#1A1A1A' }],
    filterColors: ['White', 'Red'],
    sizes: STANDARD_SIZES,
    description: 'A white cotton t-shirt with a bold red and black front print.',
  },
  {
    id: 'maroon-polo',
    name: 'Maroon Polo',
    type: 'polos', style: 'Formal',
    price: 1800, oldPrice: null, rating: 4.5,
    images: [img('p-polo-jamdani')],
    colors: [
      { name: 'Maroon', hex: '#7B3B3B' },
      { name: 'Olive', hex: '#4F4631', images: [img('p-polo-jamdani-olive')] },
      { name: 'Navy', hex: '#26324D', images: [img('p-polo-jamdani-navy')] },
    ],
    filterColors: ['Red', 'Pink'],
    sizes: STANDARD_SIZES,
    description: 'A maroon piqué polo with a striped collar and placket.',
  },
  {
    id: 'raglan-t-shirt',
    name: 'Raglan T-shirt',
    type: 't-shirts', style: 'Gym',
    price: 1050, oldPrice: 1500, rating: 5.0,
    images: [img('p-raglan')],
    colors: [{ name: 'Green / Red', hex: '#1E5A3C' }, { name: 'Black / Red', hex: '#1A1A1A' }, { name: 'White / Green', hex: '#F4F2EE' }],
    filterColors: ['Green', 'Red'],
    sizes: STANDARD_SIZES,
    description: 'A pinstriped green t-shirt with red raglan sleeves. Sporty and light.',
  },
];

const getProduct = (id) => products.find((p) => p.id === id);

const byId = (ids) => ids.map(getProduct);

export const newArrivals = byId(['black-graphic-t-shirt', 'white-printed-shirt', 'check-shirt', 'orange-contrast-t-shirt']);
export const topSelling = byId(['striped-shirt', 'orange-graphic-t-shirt', 'green-t-shirt', 'blue-printed-shirt']);
export const alsoLike = byId(['teal-polo', 'white-graphic-t-shirt', 'maroon-polo', 'raglan-t-shirt']);

// Category page default order matches the Figma grid
export const shopOrder = byId([
  'white-graphic-t-shirt', 'maroon-polo', 'raglan-t-shirt',
  'white-printed-shirt', 'check-shirt', 'orange-contrast-t-shirt',
  'striped-shirt', 'orange-graphic-t-shirt', 'green-t-shirt',
  'olive-graphic-t-shirt', 'teal-polo', 'black-graphic-t-shirt',
  'blue-printed-shirt',
]);

// ---- Colour photos ----
// The product's main `images` show its FIRST colour. Any other colour needs its own `images`;
// a colour without them has no photo and is shown as "Not available".

// "Bottle Green" matches "bottle green" and "BottleGreen"
const colorKey = (name) => String(name ?? '').toLowerCase().replace(/\s+/g, '');
export const findColor = (product, name) => product.colors.find((c) => colorKey(c.name) === colorKey(name));

// Shown instead of a missing or broken picture (never another colour's photo)
export const NO_IMAGE = PLACEHOLDER;

// The photos of one colour, or [] if that colour has none
export function colorPhotos(product, colorName) {
  const color = findColor(product, colorName);
  if (!color) return [];
  if (color.images?.length) return color.images;
  const isFirst = colorKey(product.colors[0]?.name) === colorKey(color.name);
  return isFirst ? product.images.filter((src) => src && src !== PLACEHOLDER) : [];
}

export const isColorAvailable = (product, colorName) => colorPhotos(product, colorName).length > 0;

// Colour selected when the product page opens
export const firstAvailableColor = (product) =>
  product.colors.find((c) => isColorAvailable(product, c.name)) ?? product.colors[0];

// Photos for the gallery, cart and order lines; a "No image" picture if the colour has none
export const colorImages = (product, colorName) => {
  const photos = colorPhotos(product, colorName);
  return photos.length ? photos : [NO_IMAGE];
};

// <img onError={showNoImage}> swaps a picture that fails to load for the "No image" picture
export const showNoImage = (e) => {
  if (e.currentTarget.src !== NO_IMAGE) e.currentTarget.src = NO_IMAGE;
};

export const discountPct = (p) => (p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0);

export const formatBDT = (n) => `৳${Math.round(n).toLocaleString('en-IN')}`;
