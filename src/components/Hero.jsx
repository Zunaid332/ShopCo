import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import heroImg from '../assets/img/hero.webp';
import './Hero.css';

const STATS = [
  { number: '200+', label: 'International Brands' },
  { number: '2,000+', label: 'High-Quality Products' },
  { number: '30,000+', label: 'Happy Customers' },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <h1 className="hero__title display">Find clothes that matches your style</h1>
          <p className="hero__text trim">
            Browse through our diverse range of meticulously crafted garments, designed to bring out your
            individuality and cater to your sense of style.
          </p>
          <Link to="/shop" className="btn btn--black hero__btn">Shop Now</Link>

          <div className="hero__stats">
            {STATS.map((s, i) => (
              <Fragment key={s.label}>
                {i > 0 && <span className={`stat__line ${i === 2 ? 'stat__line--2' : ''}`} />}
                <div className="stat">
                  <strong>{s.number}</strong>
                  <span>{s.label}</span>
                </div>
              </Fragment>
            ))}
          </div>
        </div>

        <div className="hero__media">
          <img className="hero__img" src={heroImg} alt="Two models wearing casual shirts" />
        </div>
      </div>
    </section>
  );
}
