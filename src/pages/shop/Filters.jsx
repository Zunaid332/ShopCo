import { useState } from 'react';
import { Link } from 'react-router-dom';
import CheckMark from '../../components/CheckMark';
import { DRESS_STYLES, FILTER_COLORS, SIZES, TYPES } from '../../data/products';
import filtersIcon from '../../assets/icons/filters.svg';
import chevron from '../../assets/icons/chevron-down.svg';
import closeIcon from '../../assets/icons/close.svg';
import { EMPTY_FILTERS, PRICE_MAX, PRICE_MIN } from './filterDefaults';

function Section({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="fsec">
      <button className="fsec__head" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span>{title}</span>
        <img src={chevron} alt="" className={open ? 'is-open' : ''} />
      </button>
      {open && <div className="fsec__body">{children}</div>}
    </div>
  );
}

function PriceSlider({ value, onChange }) {
  const [lo, hi] = value;
  const pct = (v) => ((v - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100;
  return (
    <div className="pslider">
      <div className="pslider__track">
        <div className="pslider__range" style={{ left: `${pct(lo)}%`, right: `${100 - pct(hi)}%` }} />
        <input
          type="range" min={PRICE_MIN} max={PRICE_MAX} step={50} value={lo} aria-label="Minimum price"
          onChange={(e) => onChange([Math.min(Number(e.target.value), hi - 100), hi])}
        />
        <input
          type="range" min={PRICE_MIN} max={PRICE_MAX} step={50} value={hi} aria-label="Maximum price"
          onChange={(e) => onChange([lo, Math.max(Number(e.target.value), lo + 100)])}
        />
      </div>
      <div className="pslider__labels">
        <span style={{ left: `${pct(lo)}%` }}>৳{lo.toLocaleString('en-IN')}</span>
        <span style={{ left: `${pct(hi)}%` }}>৳{hi.toLocaleString('en-IN')}</span>
      </div>
    </div>
  );
}

export default function Filters({ applied, onApply, onClose, params }) {
  const [draft, setDraft] = useState(applied);

  const toggleColor = (name) => setDraft((d) => ({
    ...d, colors: d.colors.includes(name) ? d.colors.filter((c) => c !== name) : [...d.colors, name],
  }));

  const link = (key, val) => {
    const p = new URLSearchParams(params);
    p.set(key, val);
    p.delete('page');
    return `/shop?${p.toString()}`;
  };

  return (
    <div className="filters">
      <div className="filters__head">
        <h2>Filters</h2>
        {onClose ? (
          <button onClick={onClose} aria-label="Close filters"><img src={closeIcon} alt="" className="filters__close" /></button>
        ) : (
          <img src={filtersIcon} alt="" />
        )}
      </div>
      <hr className="divider" />

      <ul className="flist">
        {TYPES.map((t) => (
          <li key={t.id}>
            <Link to={link('type', t.id)} className={params.get('type') === t.id ? 'is-active' : ''}>
              <span className="trim">{t.label}</span><img src={chevron} alt="" />
            </Link>
          </li>
        ))}
      </ul>
      <hr className="divider" />

      <Section title="Price">
        <PriceSlider value={draft.price} onChange={(price) => setDraft((d) => ({ ...d, price }))} />
      </Section>
      <hr className="divider" />

      <Section title="Colors">
        <div className="fcolors">
          {FILTER_COLORS.map((c) => {
            const on = draft.colors.includes(c.name);
            return (
              <button
                key={c.name}
                className="fcolor"
                style={{ background: c.hex }}
                aria-pressed={on}
                aria-label={c.name}
                title={c.name}
                onClick={() => toggleColor(c.name)}
              >
                {on && <CheckMark light={c.name === 'White' || c.name === 'Yellow'} />}
              </button>
            );
          })}
        </div>
      </Section>
      <hr className="divider" />

      <Section title="Size">
        <div className="fsizes">
          {SIZES.map((s) => (
            <button
              key={s}
              className={`fsize ${draft.size === s ? 'is-active' : ''}`}
              aria-pressed={draft.size === s}
              onClick={() => setDraft((d) => ({ ...d, size: d.size === s ? null : s }))}
            >
              {s}
            </button>
          ))}
        </div>
      </Section>
      <hr className="divider" />

      <Section title="Dress Style">
        <ul className="flist">
          {DRESS_STYLES.map((s) => (
            <li key={s}>
              <Link to={link('style', s)} className={params.get('style') === s ? 'is-active' : ''}>
                <span className="trim">{s}</span><img src={chevron} alt="" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <button className="btn btn--black filters__apply" onClick={() => onApply(draft)}>Apply Filter</button>
      <button className="filters__reset" onClick={() => onApply(EMPTY_FILTERS)}>Reset all</button>
    </div>
  );
}
