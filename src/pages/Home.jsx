import Hero from '../components/Hero';
import Brands from '../components/Brands';
import ProductSection from '../components/ProductSection';
import DressStyle from '../components/DressStyle';
import Testimonials from '../components/Testimonials';
import { useProducts } from '../context/ProductsContext';
import './Home.css';

export default function Home() {
  const { newArrivals, topSelling } = useProducts();
  return (
    <main>
      <Hero />
      <Brands />
      <div className="home__sections">
        <ProductSection title="New Arrivals" products={newArrivals} viewAllTo="/shop?sort=newest" />
        <div className="container"><hr className="divider home__divider" /></div>
        <ProductSection title="Top Selling" products={topSelling} viewAllTo="/shop?sort=popular" />
      </div>
      <DressStyle />
      <Testimonials />
    </main>
  );
}
