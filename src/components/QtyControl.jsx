import minus from '../assets/icons/minus.svg';
import plus from '../assets/icons/plus.svg';
import './QtyControl.css';

export default function QtyControl({ value, onChange, min = 1, max = 99, variant = 'pdp' }) {
  return (
    <div className={`qty qty--${variant}`}>
      <button type="button" aria-label="Decrease quantity" disabled={value <= min} onClick={() => onChange(value - 1)}>
        <img src={minus} alt="" />
      </button>
      <span aria-live="polite">{value}</span>
      <button type="button" aria-label="Increase quantity" disabled={value >= max} onClick={() => onChange(value + 1)}>
        <img src={plus} alt="" />
      </button>
    </div>
  );
}
