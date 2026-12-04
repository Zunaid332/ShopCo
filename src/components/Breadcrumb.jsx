import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import chevron from '../assets/icons/chevron-down.svg';
import './Breadcrumb.css';

// items: [{ label, to }]. The last item is the current page and has no link.
export default function Breadcrumb({ items }) {
  return (
    <div className="container">
      <hr className="divider" />
      <nav className="crumbs" aria-label="Breadcrumb">
        {items.map((it, i) => (
          <Fragment key={it.label}>
            {i < items.length - 1 ? (
              <span className="crumbs__item">
                <Link to={it.to}>{it.label}</Link>
                <img src={chevron} alt="" className="crumbs__chev" />
              </span>
            ) : (
              <span className="crumbs__current" aria-current="page">{it.label}</span>
            )}
          </Fragment>
        ))}
      </nav>
    </div>
  );
}
