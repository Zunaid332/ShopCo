import { useState } from 'react';
import { Link } from 'react-router-dom';
import mailIcon from '../assets/icons/mail.svg';
import socialBg from '../assets/icons/social-bg.svg';
import socialBgDark from '../assets/icons/social-bg-dark.svg';
import twitter from '../assets/icons/twitter.svg';
import facebook from '../assets/icons/facebook.svg';
import instagram from '../assets/icons/instagram.svg';
import github from '../assets/icons/github.svg';
import visa from '../assets/icons/badge-visa.svg';
import mastercard from '../assets/icons/badge-mastercard.svg';
import paypal from '../assets/icons/badge-paypal.svg';
import applepay from '../assets/icons/badge-applepay.svg';
import gpay from '../assets/icons/badge-gpay.svg';
import './Footer.css';

const SOCIALS = [
  { name: 'Twitter', url: 'https://x.com', bg: socialBg, icon: twitter, w: 11.174, h: 9.032 },
  { name: 'Facebook', url: 'https://facebook.com', bg: socialBgDark, icon: facebook, w: 6.323, h: 12.175 },
  { name: 'Instagram', url: 'https://instagram.com', bg: socialBg, icon: instagram, w: 13.548, h: 13.549 },
  { name: 'GitHub', url: 'https://github.com', bg: socialBg, icon: github, w: 12.96, h: 12.645 },
];

// Each footer link opens an info page (content in src/data/infoPages.js)
const COLUMNS = [
  { title: 'Company', links: [['About', 'about'], ['Features', 'features'], ['Works', 'works'], ['Career', 'career']] },
  { title: 'Help', links: [['Customer Support', 'support'], ['Delivery Details', 'delivery'], ['Terms & Conditions', 'terms'], ['Privacy Policy', 'privacy']] },
  { title: 'FAQ', links: [['Account', 'faq-account'], ['Manage Deliveries', 'faq-deliveries'], ['Orders', 'faq-orders'], ['Payments', 'faq-payments']] },
  { title: 'Resources', links: [['Free eBooks', 'ebooks'], ['Development Tutorial', 'tutorial'], ['How to - Blog', 'blog'], ['Youtube Playlist', 'youtube']] },
];

const BADGES = [
  { name: 'Visa', src: visa },
  { name: 'Mastercard', src: mastercard },
  { name: 'PayPal', src: paypal },
  { name: 'Apple Pay', src: applepay },
  { name: 'Google Pay', src: gpay },
];

function Newsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return;
    setDone(true);
    setEmail('');
  };
  return (
    <div className="container">
      <div className="newsletter">
        <h2 className="newsletter__title display">Stay upto date about our latest offers</h2>
        <form className="newsletter__form" onSubmit={submit}>
          <label className="newsletter__input">
            <img src={mailIcon} alt="" width="24" height="24" />
            <input
              type="email"
              required
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setDone(false); }}
            />
          </label>
          <button className="newsletter__btn" type="submit">
            {done ? 'Subscribed! Check your inbox' : 'Subscribe to Newsletter'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="footer">
      <Newsletter />
      <div className="footer__bg">
        <div className="container">
          <div className="footer__top">
            <div className="footer__brand">
              <Link to="/" className="footer__logo display">SHOP.CO</Link>
              <p className="footer__about">
                We have clothes that suits your style and which you’re proud to wear. From women to men.
              </p>
              <div className="footer__socials">
                {SOCIALS.map((s) => (
                  <a key={s.name} href={s.url} target="_blank" rel="noreferrer" aria-label={s.name} className="social">
                    <img src={s.bg} alt="" width="28" height="28" />
                    <img src={s.icon} alt="" className="social__icon" style={{ width: s.w, height: s.h }} />
                  </a>
                ))}
              </div>
            </div>
            {COLUMNS.map((c) => (
              <div key={c.title} className="footer__col">
                <h3 className="footer__heading">{c.title}</h3>
                <ul>
                  {c.links.map(([label, slug]) => <li key={label}><Link to={`/info/${slug}`}>{label}</Link></li>)}
                </ul>
              </div>
            ))}
          </div>
          <hr className="divider" />
          <div className="footer__bottom">
            <p className="footer__copy">Shop.co © 2000-2026, All Rights Reserved</p>
            <div className="footer__badges">
              {BADGES.map((b) => (
                <span key={b.name} className="badge" title={b.name}>
                  <img src={b.src} alt={b.name} />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
