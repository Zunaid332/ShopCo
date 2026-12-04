import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';
import ProductCard from '../components/ProductCard';
import useClickOutside from '../hooks/useClickOutside';
import { TYPES } from '../data/products';
import { useProducts } from '../context/ProductsContext';
import filtersIcon from '../assets/icons/filters.svg';
import chevron from '../assets/icons/chevron-down.svg';
import arrowLeft from '../assets/icons/arrow-left.svg';
import arrowRight from '../assets/icons/arrow-right.svg';
import Filters from './shop/Filters';
import { EMPTY_FILTERS, PRICE_MAX, PRICE_MIN } from './shop/filterDefaults';
import './Category.css';

const SORTS = [
  { id: 'popular', label: 'Most Popular' },
  { id: 'newest', label: 'Newest' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
];

function pageList(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const set = new Set([1, 2, 3, total - 2, total - 1, total, current]);
  const arr = [...set].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const out = [];
  arr.forEach((n, i) => { if (i && n - arr[i - 1] > 1) out.push('...'); out.push(n); });
  return out;
}

export default function Category() {
  const { shopOrder } = useProducts();
  const [params, setParams] = useSearchParams();
  const [applied, setApplied] = useState(EMPTY_FILTERS);
  const [sheet, setSheet] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useClickOutside(() => setSortOpen(false));
  // 9 per page on desktop (3×3), 6 on mobile (2×3) as in the Figma frames
  const [perPage, setPerPage] = useState(() => (window.innerWidth < 768 ? 6 : 9));
  useEffect(() => {
    const onResize = () => setPerPage(window.innerWidth < 768 ? 6 : 9);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const type = params.get('type');
  const style = params.get('style');
  const q = params.get('q');
  const sale = params.get('sale');
  const sort = params.get('sort') ?? 'popular';
  const page = Math.max(1, Math.floor(Number(params.get('page'))) || 1);

  useEffect(() => {
    if (!sheet) return undefined;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [sheet]);

  const filtered = useMemo(() => {
    let list = shopOrder.filter((p) => {
      if (type && p.type !== type) return false;
      if (style && p.style !== style) return false;
      if (sale && !p.oldPrice) return false;
      if (q && !p.name.toLowerCase().includes(q.toLowerCase())) return false;
      // the slider's ends are open, so products the admin prices below ৳500 or above ৳3,000 still show
      if (applied.price[0] > PRICE_MIN && p.price < applied.price[0]) return false;
      if (applied.price[1] < PRICE_MAX && p.price > applied.price[1]) return false;
      if (applied.colors.length && !p.filterColors.some((c) => applied.colors.includes(c))) return false;
      if (applied.size && !p.sizes.includes(applied.size)) return false;
      return true;
    });
    if (sort === 'popular') list = [...list].sort((a, b) => b.rating - a.rating);
    if (sort === 'newest') list = [...list].reverse();
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [shopOrder, type, style, sale, q, applied, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const current = Math.min(page, pages);
  const visible = filtered.slice((current - 1) * perPage, current * perPage);
  const from = filtered.length ? (current - 1) * perPage + 1 : 0;
  const to = Math.min(current * perPage, filtered.length);

  const title = q ? `“${q}”` : style ?? TYPES.find((t) => t.id === type)?.label ?? (sale ? 'On Sale' : 'All Products');

  const setParam = (key, val) => {
    const p = new URLSearchParams(params);
    if (val == null) p.delete(key); else p.set(key, val);
    if (key !== 'page') p.delete('page');
    setParams(p);
  };
  const goPage = (n) => { setParam('page', n); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const apply = (f) => { setApplied(f); setParam('page', null); setSheet(false); };

  return (
    <main>
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: title }]} />

      <div className="container shop">
        <aside className="shop__sidebar">
          <Filters key={JSON.stringify(applied)} applied={applied} onApply={apply} params={params} />
        </aside>

        <section className="shop__main">
          <div className="shop__head">
            <h1 className="shop__title">{title}</h1>
            <p className="shop__count trim">
              Showing {from}-{to} of {filtered.length} Products
            </p>
            <div className="shop__sort" ref={sortRef}>
              <button className="trim" onClick={() => setSortOpen(!sortOpen)} aria-expanded={sortOpen}>
                Sort by: <strong>{SORTS.find((s) => s.id === sort)?.label}</strong>
                <img src={chevron} alt="" />
              </button>
              {sortOpen && (
                <ul className="shop__sortlist">
                  {SORTS.map((s) => (
                    <li key={s.id}>
                      <button className={s.id === sort ? 'is-active' : ''} onClick={() => { setParam('sort', s.id); setSortOpen(false); }}>
                        {s.label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <button className="shop__filterbtn" onClick={() => setSheet(true)} aria-label="Open filters">
              <img src={filtersIcon} alt="" />
            </button>
          </div>

          {visible.length ? (
            <div className="shop__grid">
              {visible.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div className="shop__empty">
              <p>No products match these filters.</p>
              <button className="btn btn--outline" onClick={() => { apply(EMPTY_FILTERS); setParams({}); }}>Clear filters</button>
            </div>
          )}

          <hr className="divider shop__divider" />
          <nav className="pager" aria-label="Pagination">
            <button className="pager__btn" disabled={current <= 1} onClick={() => goPage(current - 1)}>
              <img src={arrowLeft} alt="" /> <span>Previous</span>
            </button>
            <div className="pager__nums">
              {pageList(current, pages).map((n, i) => (
                n === '...' ? <span key={`d${i}`} className="pager__num">...</span> : (
                  <button key={n} className={`pager__num ${n === current ? 'is-active' : ''}`} onClick={() => goPage(n)} aria-current={n === current ? 'page' : undefined}>
                    {n}
                  </button>
                )
              ))}
            </div>
            <button className="pager__btn" disabled={current >= pages} onClick={() => goPage(current + 1)}>
              <span>Next</span> <img src={arrowRight} alt="" />
            </button>
          </nav>
        </section>
      </div>

      {/* Mobile filter sheet */}
      <div className={`fsheet ${sheet ? 'is-open' : ''}`} aria-hidden={!sheet}>
        <div className="fsheet__backdrop" onClick={() => setSheet(false)} />
        <div className="fsheet__panel">
          {sheet && <Filters applied={applied} onApply={apply} onClose={() => setSheet(false)} params={params} />}
        </div>
      </div>
    </main>
  );
}
