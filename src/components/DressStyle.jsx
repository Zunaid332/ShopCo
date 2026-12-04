import { Link } from 'react-router-dom';
import casual from '../assets/img/style-casual.webp';
import formal from '../assets/img/style-formal.webp';
import party from '../assets/img/style-party.webp';
import gym from '../assets/img/style-gym.webp';
import './DressStyle.css';

// size "sm" = narrow card, "lg" = wide card (row 1: sm + lg, row 2: lg + sm)
const STYLES = [
  { name: 'Casual', img: casual, size: 'sm' },
  { name: 'Formal', img: formal, size: 'lg' },
  { name: 'Party', img: party, size: 'lg' },
  { name: 'Gym', img: gym, size: 'sm' },
];

export default function DressStyle() {
  return (
    <section className="container">
      <div className="dstyle">
        <h2 className="dstyle__title display">Browse by dress style</h2>
        <div className="dstyle__grid">
          {STYLES.map((s) => (
            <Link key={s.name} to={`/shop?style=${s.name}`} className={`dstyle__card dstyle__card--${s.size}`}>
              <img src={s.img} alt="" />
              <span>{s.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
