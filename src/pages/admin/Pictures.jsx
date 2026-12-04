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

  const addUrl = () => {
    if (!/^https?:\/\//i.test(url.trim())) return onError('Image link must start with http:// or https://');
    onError('');
    onChange([...images, url.trim()].slice(0, max));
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
        <input placeholder="or paste an image link (https://…)" value={url} onChange={(e) => setUrl(e.target.value)} />
        <button type="button" className="btn btn--outline adm__small" onClick={addUrl}>Add link</button>
      </div>
    </>
  );
}
