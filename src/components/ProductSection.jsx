import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';
import './ProductSection.css';

export default function ProductSection({ title, products, viewAllTo = '/shop', showButton = true, id }) {
  return (
    <section className="psection" id={id}>
      <div className="container">
        <h2 className="psection__title display">{title}</h2>
      </div>
      <div className="container psection__scroller">
        <div className="psection__grid">
          {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
      {showButton && (
        <div className="container psection__more">
          <Link to={viewAllTo} className="btn btn--outline psection__btn">View All</Link>
        </div>
      )}
    </section>
  );
}
