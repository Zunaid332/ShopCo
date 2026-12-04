// Product images can be:
//  - 'asset:p-xxx.webp'  a picture bundled in src/assets/img (the demo products)
//  - a normal https:// link or a small uploaded picture (data: URL) added from the admin panel
const bundled = import.meta.glob('../assets/img/p-*.webp', { eager: true, query: '?url', import: 'default' });

const ASSETS = Object.fromEntries(
  Object.entries(bundled).map(([path, url]) => [path.split('/').pop(), url]),
);

export const PLACEHOLDER =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><rect width="600" height="600" fill="#F0EEED"/><text x="300" y="310" font-family="sans-serif" font-size="28" fill="#999" text-anchor="middle">No image</text></svg>',
  );

export const resolveImage = (value) => (value?.startsWith('asset:') ? ASSETS[value.slice(6)] : value);

// built URL → 'asset:name.webp' (used when the demo products are copied into Firestore)
export const toAssetRef = (url) => {
  const hit = Object.entries(ASSETS).find(([, u]) => u === url);
  return hit ? `asset:${hit[0]}` : url;
};

// Shrinks an uploaded picture so it fits inside a Firestore document (free plan, no Storage needed)
export function fileToDataUrl(file, maxSize = 800, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('That file is not a picture'));
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
