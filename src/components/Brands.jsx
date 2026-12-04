import versace from '../assets/icons/versace.svg';
import zara from '../assets/icons/zara.svg';
import gucci from '../assets/icons/gucci.svg';
import prada from '../assets/icons/prada.svg';
import calvin from '../assets/icons/calvin.svg';
import './Brands.css';

const BRANDS = [
  { name: 'Versace', src: versace, cls: 'versace' },
  { name: 'Zara', src: zara, cls: 'zara' },
  { name: 'Gucci', src: gucci, cls: 'gucci' },
  { name: 'Prada', src: prada, cls: 'prada' },
  { name: 'Calvin Klein', src: calvin, cls: 'calvin' },
];

export default function Brands() {
  return (
    <div className="brands" id="brands">
      <div className="container brands__row">
        {BRANDS.map((b) => (
          <img key={b.name} src={b.src} alt={b.name} className={`brands__logo brands__logo--${b.cls}`} />
        ))}
      </div>
    </div>
  );
}
