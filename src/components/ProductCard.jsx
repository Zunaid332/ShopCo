import { Link } from 'react-router-dom';
import Rating from './Rating';
import Price from './Price';
import './ProductCard.css';

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="pcard">
      <div className="pcard__img">
        <img src={product.images[0]} alt={product.name} />
      </div>
      <h3 className="pcard__name">{product.name}</h3>
      <Rating rating={product.rating} />
      <Price product={product} />
    </Link>
  );
}
