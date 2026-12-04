import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { ProductsProvider } from './context/ProductsContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';

// Other pages load on demand so the first visit downloads less JavaScript
const Category = lazy(() => import('./pages/Category'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Cart = lazy(() => import('./pages/Cart'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Auth = lazy(() => import('./pages/Auth'));
const Account = lazy(() => import('./pages/Account'));
const Admin = lazy(() => import('./pages/Admin'));
const Info = lazy(() => import('./pages/Info'));

// Hash URLs for static hosts that can't send every path to index.html (npm run build:preview)
const Router = import.meta.env.MODE === 'hash' ? HashRouter : BrowserRouter;

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

const Centered = ({ children }) => (
  <main className="container" style={{ padding: '96px 0', textAlign: 'center' }}>{children}</main>
);

// /account needs a logged-in customer; /admin needs a user whose role is "admin"
function Protected({ admin = false, children }) {
  const { user, loading, isAdmin } = useAuth();
  const location = useLocation();
  if (loading) return <Centered>Loading…</Centered>;
  if (!user) return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  if (admin && !isAdmin) {
    return (
      <Centered>
        <h1 className="display" style={{ fontSize: 32 }}>Admin only</h1>
        <p style={{ margin: '12px 0 24px', color: 'var(--text-60)' }}>This page is only for the shop admin.</p>
        <a href="/" className="btn btn--black">Back to Home</a>
      </Centered>
    );
  }
  return children;
}

export default function App() {
  return (
    <Router>
      <ProductsProvider>
        <AuthProvider>
          <CartProvider>
            <ScrollToTop />
            <Header />
            <Suspense fallback={<Centered>Loading…</Centered>}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Category />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/login" element={<Auth mode="login" />} />
                <Route path="/signup" element={<Auth mode="signup" />} />
                <Route path="/account" element={<Protected><Account /></Protected>} />
                <Route path="/admin" element={<Protected admin><Admin /></Protected>} />
                <Route path="/info/:slug" element={<Info />} />
                <Route path="*"element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
            <Footer />
          </CartProvider>
        </AuthProvider>
      </ProductsProvider>
    </Router>
  );
}
