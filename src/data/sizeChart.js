// Garment measurements in inches, in the S / M / L / XL style used by Bangladeshi clothing brands.
// Chest is measured all the way around the garment under the arms, length from the top of the
// shoulder to the hem. These are typical numbers for a regular fit.

// Size names used in the shop -> the short labels printed on Bangladeshi size tags
export const SIZE_LABELS = {
  'XX-Small': 'XXS',
  'X-Small': 'XS',
  Small: 'S',
  Medium: 'M',
  Large: 'L',
  'X-Large': 'XL',
  'XX-Large': 'XXL',
  '3X-Large': '3XL',
  '4X-Large': '4XL',
};

export const SIZE_CHARTS = {
  't-shirts': {
    columns: ['Chest', 'Length', 'Shoulder'],
    rows: {
      'XX-Small': [34, 25, 15],
      'X-Small': [36, 26, 15.5],
      Small: [38, 27, 16.5],
      Medium: [40, 28, 17.5],
      Large: [42, 29, 18.5],
      'X-Large': [44, 30, 19.5],
      'XX-Large': [46, 31, 20.5],
      '3X-Large': [48, 32, 21.5],
      '4X-Large': [50, 33, 22.5],
    },
  },
  shirts: {
    columns: ['Chest', 'Length', 'Sleeve', 'Collar'],
    rows: {
      'XX-Small': [36, 27, 23, 14],
      'X-Small': [38, 28, 23.5, 14.5],
      Small: [40, 29, 24, 15],
      Medium: [42, 30, 24.5, 15.5],
      Large: [44, 31, 25, 16],
      'X-Large': [46, 32, 25.5, 16.5],
      'XX-Large': [48, 33, 26, 17],
      '3X-Large': [50, 34, 26.5, 17.5],
      '4X-Large': [52, 35, 27, 18],
    },
  },
  polos: {
    columns: ['Chest', 'Length', 'Shoulder'],
    rows: {
      'XX-Small': [35, 25.5, 15.5],
      'X-Small': [37, 26.5, 16],
      Small: [39, 27.5, 17],
      Medium: [41, 28.5, 18],
      Large: [43, 29.5, 19],
      'X-Large': [45, 30.5, 20],
      'XX-Large': [47, 31.5, 21],
      '3X-Large': [49, 32.5, 22],
      '4X-Large': [51, 33.5, 23],
    },
  },
};

export const HOW_TO_MEASURE = [
  ['Chest', 'Measure around the fullest part of your chest, under the arms. Add 2–4 inches for a regular fit.'],
  ['Length', 'From the highest point of the shoulder, next to the collar, down to the hem.'],
  ['Shoulder', 'Straight across the back, from one shoulder seam to the other.'],
  ['Sleeve', 'From the shoulder seam to the end of the cuff.'],
  ['Collar', 'Around the neck where the collar sits, with one finger of space.'],
];
