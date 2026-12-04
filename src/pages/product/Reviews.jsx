import { useMemo, useState } from 'react';
import { Stars } from '../../components/Rating';
import { useAuth } from '../../context/AuthContext';
import { productReviews } from '../../data/reviews';
import verified from '../../assets/icons/verified.svg';
import more from '../../assets/icons/more.svg';
import sliders from '../../assets/icons/filter-sliders.svg';
import chevron from '../../assets/icons/chevron-down.svg';

function ReviewCard({ r }) {
  return (
    <article className="rcard">
      <div className="rcard__top">
        <Stars rating={r.rating} className="rcard__stars" />
        <span className="rcard__more" aria-hidden="true"><img src={more} alt="" /></span>
      </div>
      <div className="rcard__name">
        <span>{r.name}</span>
        <img src={verified} alt="Verified buyer" />
      </div>
      <p className="rcard__text">{r.text}</p>
      <p className="rcard__date">Posted on {r.date}</p>
    </article>
  );
}

function ReviewForm({ onSubmit, onCancel }) {
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  return (
    <form
      className="rform"
      onSubmit={(e) => {
        e.preventDefault();
        if (!name.trim() || !text.trim()) return;
        const date = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
        onSubmit({ name: name.trim(), rating: Number(rating), text: `"${text.trim()}"`, date });
      }}
    >
      <input required placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
      <select value={rating} onChange={(e) => setRating(e.target.value)} aria-label="Rating">
        {[5, 4.5, 4, 3.5, 3].map((n) => <option key={n} value={n}>{n} stars</option>)}
      </select>
      <textarea required rows="3" placeholder="Share your thoughts about this product" value={text} onChange={(e) => setText(e.target.value)} />
      <div className="rform__actions">
        <button type="button" className="btn btn--outline" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn btn--black">Submit Review</button>
      </div>
    </form>
  );
}

export default function Reviews() {
  // admins manage the shop and can't review products (like they can't order)
  // hidden until the role has loaded, so the button never flashes in for an admin on refresh
  const { isAdmin, loading } = useAuth();
  const canReview = !loading && !isAdmin;
  const [list, setList] = useState(productReviews);
  const [sort, setSort] = useState('latest');
  const [shown, setShown] = useState(() => (window.innerWidth < 768 ? 3 : 6));
  const [writing, setWriting] = useState(false);

  const sorted = useMemo(() => {
    const arr = [...list];
    if (sort === 'high') arr.sort((a, b) => b.rating - a.rating);
    if (sort === 'low') arr.sort((a, b) => a.rating - b.rating);
    return arr;
  }, [list, sort]);

  return (
    <div className="reviews">
      <div className="reviews__head">
        <h2 className="reviews__title">All Reviews <span className="trim">({451 + list.length - productReviews.length})</span></h2>
        <div className="reviews__controls">
          <button className="reviews__filter" aria-label="Sort reviews" onClick={() => setSort(sort === 'high' ? 'low' : 'high')}>
            <img src={sliders} alt="" />
          </button>
          <label className="reviews__sort">
            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort reviews">
              <option value="latest">Latest</option>
              <option value="high">Highest</option>
              <option value="low">Lowest</option>
            </select>
            <img src={chevron} alt="" />
          </label>
          {canReview && <button className="btn btn--black reviews__write" onClick={() => setWriting(true)}>Write a Review</button>}
        </div>
      </div>

      {writing && canReview && (
        <ReviewForm
          onCancel={() => setWriting(false)}
          onSubmit={(r) => { setList([r, ...list]); setSort('latest'); setWriting(false); }}
        />
      )}

      <div className="reviews__grid">
        {sorted.slice(0, shown).map((r) => <ReviewCard key={r.name + r.date} r={r} />)}
      </div>
      {shown < sorted.length && (
        <div className="reviews__more">
          <button className="btn btn--outline" onClick={() => setShown((n) => n + 4)}>Load More Reviews</button>
        </div>
      )}
    </div>
  );
}
