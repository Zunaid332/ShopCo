import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import TopBar from './TopBar';
import useClickOutside from '../hooks/useClickOutside';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { TYPES } from '../data/products';
import closeIcon from '../assets/icons/close.svg';
import chevronDown from '../assets/icons/chevron-down.svg';
import searchIcon from '../assets/icons/search.svg';
import cartIcon from '../assets/icons/cart.svg';
import userIcon from '../assets/icons/user.svg';
import hamburger from '../assets/icons/hamburger.svg';
import './Header.css';

function SearchField({ autoFocus, onDone }) {
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const submit = (e) => {
    e.preventDefault();
    navigate(q.trim() ? `/shop?q=${encodeURIComponent(q.trim())}` : '/shop');
    onDone?.();
  };
  return (
    <form className="search" role="search" onSubmit={submit}>
      <img src={searchIcon} alt="" width="24" height="24" />
      <input
        type="search"
        placeholder="Search for products..."
        aria-label="Search for products"
        value={q}
        autoFocus={autoFocus}
        onChange={(e) => setQ(e.target.value)}
      />
    </form>
  );
}

function ShopMenu() {
  const [open, setOpen] = useState(false);
  const ref = useClickOutside(() => setOpen(false));
  return (
    <div className="shopmenu" ref={ref}>
      <button className="nav__link" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        Shop <img src={chevronDown} alt="" width="16" height="16" className={open ? 'is-open' : ''} />
      </button>
      {open && (
        <ul className="shopmenu__list" onClick={() => setOpen(false)}>
          <li><Link to="/shop">All Products</Link></li>
          {TYPES.map((t) => (
            <li key={t.id}><Link to={`/shop?type=${t.id}`}>{t.label}</Link></li>
          ))}
        </ul>
      )}
    </div>
  );
}

function AccountMenu({ count }) {
  const { user, displayName, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useClickOutside(() => setOpen(false));
  return (
    <div className="account" ref={ref}>
      <button aria-label="Account" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <img src={userIcon} alt="" width="24" height="24" />
      </button>
      {open && (
        <ul className="shopmenu__list account__list" onClick={() => setOpen(false)}>
          {user ? (
            <>
              <li className="account__hi">Hi, {displayName}</li>
              <li><Link to="/account">My Account</Link></li>
              <li><Link to="/cart">My Cart {count > 0 && `(${count})`}</Link></li>
              <li><button className="account__out" onClick={async () => { await logout(); navigate('/'); }}>Log Out</button></li>
            </>
          ) : (
            <>
              <li><Link to="/login">Log In</Link></li>
              <li><Link to="/signup">Sign Up</Link></li>
              <li><Link to="/cart">My Cart {count > 0 && `(${count})`}</Link></li>
            </>
          )}
        </ul>
      )}
    </div>
  );
}

// Admins only manage the shop: logo, Admin and Log out, no search, cart or account menu
function AdminHeader() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  return (
    <>
      <TopBar />
      <header className="header">
        <div className="container header__row">
          <Link to="/" className="header__logo display">SHOP.CO</Link>
          <nav className="header__admin" aria-label="Admin">
            <Link to="/admin" className="nav__link">Admin</Link>
            <button className="nav__link" onClick={async () => { await logout(); navigate('/'); }}>Log out</button>
          </nav>
        </div>
      </header>
    </>
  );
}

export default function Header() {
  const { loading, isAdmin } = useAuth();
  if (isAdmin) return <AdminHeader />;
  return <ShopHeader pending={loading} />;
}

function ShopHeader({ pending }) {
  const { count } = useCart();
  const { user, logout } = useAuth();
  const [drawer, setDrawer] = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);

  useEffect(() => {
    if (!drawer) return undefined;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [drawer]);

  const navLinks = [
    { to: '/shop?sale=1', label: 'On Sale' },
    { to: '/shop?sort=newest', label: 'New Arrivals' },
    { to: '/#brands', label: 'Brands' }, // scrolls to the brand logos strip on the home page
  ];

  return (
    <>
      <TopBar />
      <header className="header">
        {/* while the login and role are loading only the logo shows, so an admin never sees the shop menus flash */}
        <div className={`container header__row ${pending ? 'is-pending' : ''}`}>
          <button className="header__burger" aria-label="Open menu" onClick={() => setDrawer(true)}>
            <img src={hamburger} alt="" width="24" height="24" />
          </button>
          <Link to="/" className="header__logo display">SHOP.CO</Link>

          <nav className="nav" aria-label="Main">
            <ShopMenu />
            {navLinks.map((l) => (
              <Link key={l.label} to={l.to} className="nav__link">{l.label}</Link>
            ))}
          </nav>

          <div className="header__search"><SearchField /></div>

          <div className="header__icons">
            <button className="header__searchbtn" aria-label="Search" onClick={() => setMobileSearch((v) => !v)}>
              <img src={searchIcon} alt="" width="24" height="24" />
            </button>
            <NavLink to="/cart" className="header__cart" aria-label={`Cart, ${count} items`}>
              <img src={cartIcon} alt="" width="24" height="24" />
              {count > 0 && <span className="header__badge">{count > 99 ? '99+' : count}</span>}
            </NavLink>
            <AccountMenu count={count} />
          </div>
        </div>

        {mobileSearch && (
          <div className="container header__mobilesearch">
            <SearchField autoFocus onDone={() => setMobileSearch(false)} />
          </div>
        )}
      </header>

      <div className={`drawer ${drawer ? 'is-open' : ''}`} aria-hidden={!drawer}>
        <div className="drawer__backdrop" onClick={() => setDrawer(false)} />
        <aside className="drawer__panel">
          <div className="drawer__head">
            <span className="display drawer__logo">SHOP.CO</span>
            <button aria-label="Close menu" onClick={() => setDrawer(false)}>
              <img src={closeIcon} alt="" width="20" height="20" style={{ filter: 'invert(1)' }} />
            </button>
          </div>
          <nav className="drawer__nav" onClick={() => setDrawer(false)}>
            <Link to="/">Home</Link>
            <Link to="/shop">Shop All</Link>
            {TYPES.map((t) => <Link key={t.id} to={`/shop?type=${t.id}`}>{t.label}</Link>)}
            {navLinks.map((l) => <Link key={l.label} to={l.to}>{l.label}</Link>)}
            <Link to="/cart">Cart {count > 0 && `(${count})`}</Link>
            {user ? (
              <>
                <Link to="/account">My Account</Link>
                <Link to="/" onClick={logout}>Log Out</Link>
              </>
            ) : (
              <>
                <Link to="/login">Log In</Link>
                <Link to="/signup">Sign Up</Link>
              </>
            )}
          </nav>
        </aside>
      </div>
    </>
  );
}
