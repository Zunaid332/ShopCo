import { discountPct, formatBDT } from '../data/products';
import './Price.css';

export default function Price({ product, variant = 'card' }) {
  const pct = discountPct(product);
  return (
    <div className={`price price--${variant}`}>
      <span className="price__now">{formatBDT(product.price)}</span>
      {product.oldPrice && (
        <>
          <s className="price__old">{formatBDT(product.oldPrice)}</s>
          <span className="price__badge">-{pct}%</span>
        </>
      )}
    </div>
  );
}
