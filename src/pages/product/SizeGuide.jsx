import { useEffect, useRef, useState } from 'react';
import { HOW_TO_MEASURE, SIZE_CHARTS, SIZE_LABELS } from '../../data/sizeChart';
import { TYPES } from '../../data/products';
import closeIcon from '../../assets/icons/close.svg';
import './SizeGuide.css';

const toCm = (inches) => Math.round(inches * 2.54);

// Size chart pop-up for one product type, showing only the sizes the product comes in
export default function SizeGuide({ type, sizes, selected, onClose }) {
  const ref = useRef(null);
  const [unit, setUnit] = useState('in');
  const chart = SIZE_CHARTS[type] ?? SIZE_CHARTS['t-shirts'];
  const typeLabel = TYPES.find((t) => t.id === type)?.label ?? 'T-shirts';
  const rows = sizes.filter((s) => chart.rows[s]);
  const tips = HOW_TO_MEASURE.filter(([name]) => chart.columns.includes(name));

  useEffect(() => { ref.current.showModal(); }, []);

  return (
    <dialog
      ref={ref}
      className="sguide"
      aria-labelledby="sguide-title"
      onClose={onClose}
      // a click on the dark backdrop lands on the <dialog> itself
      onClick={(e) => { if (e.target === ref.current) ref.current.close(); }}
    >
      <div className="sguide__head">
        <h2 id="sguide-title" className="sguide__title display">Size Guide</h2>
        <button type="button" className="sguide__close" aria-label="Close size guide" onClick={() => ref.current.close()}>
          <img src={closeIcon} alt="" width="20" height="20" />
        </button>
      </div>
      <p className="sguide__sub">{typeLabel}, regular fit. Garment measurements in {unit === 'in' ? 'inches' : 'centimetres'}.</p>

      <div className="sguide__units" role="group" aria-label="Units">
        {[['in', 'Inches'], ['cm', 'cm']].map(([id, label]) => (
          <button key={id} type="button" className={`chip ${unit === id ? 'is-active' : ''}`} aria-pressed={unit === id} onClick={() => setUnit(id)}>
            {label}
          </button>
        ))}
      </div>

      <div className="sguide__scroll">
        <table className="sguide__table">
          <thead>
            <tr>
              <th scope="col">Size</th>
              {chart.columns.map((c) => <th key={c} scope="col">{c}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((s) => (
              <tr key={s} className={s === selected ? 'is-active' : ''}>
                <th scope="row">{SIZE_LABELS[s]} <small>{s}</small></th>
                {chart.rows[s].map((v, i) => <td key={chart.columns[i]}>{unit === 'in' ? v : toCm(v)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 className="sguide__h">How to measure</h3>
      <ul className="sguide__tips">
        {tips.map(([name, text]) => <li key={name}><strong>{name}:</strong> {text}</li>)}
      </ul>
      <p className="sguide__note">Between two sizes? Choose the bigger one. Free size exchange within 7 days.</p>
    </dialog>
  );
}
