import { useRef, useState } from 'react';
import { fileToDataUrl, resolveImage } from '../../lib/images';

// Picture list for the product form: upload (shrunk to `size` px) or paste a link, with preview and remove
export default function Pictures({ images, onChange, onError, max, size, small = false }) {
  const [url, setUrl] = useState('');
  const fileRef = useRef(null);

  const addFiles = async (e) => {
    onError('');
    try {
      const urls = await Promise.all([...e.target.files].map((file) => fileToDataUrl(file, size)));
      onChange([...images, ...urls].slice(0, max));
    } catch (err) { onError(err.message); }
    e.target.value = '';
  };

  // Accepts a web link, or "asset:p-name.webp" for a picture bundled in src/assets/img
  const addUrl = () => {
    const value = url.trim();
    if (value.startsWith('asset:')) {
      if (!resolveImage(value)) return onError(`There is no bundled picture called "${value.slice(6)}".`);
    } else if (!/^https:\/\/\S+$/i.test(value)) {
      return onError('Image link must start with https:// (or use asset:p-name.webp for a bundled picture).');
    }
    onError('');
    onChange([...images, value].slice(0, max));
    setUrl('');
  };

  return (
    <>
      <div className={`pform__imgs ${small ? 'pform__imgs--small' : ''}`}>
        {images.map((img, i) => (
          <div key={i} className="pform__img">
            <img src={resolveImage(img)} alt="" />
            <button type="button" aria-label="Remove picture" onClick={() => onChange(images.filter((_, j) => j !== i))}>×</button>
          </div>
        ))}
        {images.length < max && (
          <button type="button" className="pform__upload" onClick={() => fileRef.current.click()}>+ Upload</button>
        )}
      </div>
      <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={addFiles} />
      <div className="pform__url">
        <input placeholder="or paste an image link (https://…)" aria-label="Image link" value={url} onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addUrl(); } }} />
        <button type="button" className="btn btn--outline adm__small" onClick={addUrl}>Add link</button>
      </div>
    </>
  );
}
