import { useEffect, useState } from 'react';
import { testimonials } from '../data/reviews';
import reviewStars from '../assets/icons/stars-review-5.svg';
import verified from '../assets/icons/verified.svg';
import arrow from '../assets/icons/arrow-1.svg';
import './Testimonials.css';

function useVisibleCount() {
  const get = () => (window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3);
  const [n, setN] = useState(get);
  useEffect(() => {
    const onResize = () => setN(get());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return n;
}

export default function Testimonials() {
  const visible = useVisibleCount();
  const max = testimonials.length - visible;
  // Desktop starts at 1 so a blurred card peeks in on the left, as in the design
  const [start, setStart] = useState(1);
  const idx = Math.min(start, max);

  return (
    <section className="tm">
      <div className="container">
        <div className="tm__head">
          <h2 className="tm__title display">Our happy customers</h2>
          <div className="tm__arrows">
            <button aria-label="Previous review" disabled={idx <= 0} onClick={() => setStart(Math.max(0, idx - 1))}>
              <img src={arrow} alt="" className="tm__arrow tm__arrow--left" />
            </button>
            <button aria-label="Next review" disabled={idx >= max} onClick={() => setStart(Math.min(max, idx + 1))}>
              <img src={arrow} alt="" className="tm__arrow tm__arrow--right" />
            </button>
          </div>
        </div>
        <div className="tm__viewport">
          <div className="tm__track" style={{ '--i': idx }}>
            {testimonials.map((t, i) => (
              <article
                key={t.name}
                className={`tm__card ${i < idx || i >= idx + visible ? 'is-blurred' : ''}`}
                aria-hidden={i < idx || i >= idx + visible}
              >
                <img src={reviewStars} alt={`${t.rating} stars`} className="tm__stars" />
                <div className="tm__name">
                  <span>{t.name}</span>
                  <img src={verified} alt="Verified buyer" />
                </div>
                <p className="tm__text">{t.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
