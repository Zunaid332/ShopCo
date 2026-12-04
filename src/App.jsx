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

// New page → start at the top. A link with a #hash (e.g. "Brands" → /#brands) scrolls to that section instead.
function ScrollToTop() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => { if (!hash) window.scrollTo(0, 0); }, [pathname, hash]);
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [pathname, hash, key]);
  return null;
}

const Centered = ({ children }) => (
  <main className="container" style={{ padding: '96px 0', textAlign: 'center' }}>{children}</main>
);

// /account needs a logged-in customer; /admin needs a user whose users/{uid}.role is "admin".
// Nothing is decided while the login and the role are still loading, so a refresh never bounces an admin.
function Protected({ admin = false, children }) {
  const { user, loading, isAdmin } = useAuth();
  const location = useLocation();
  if (loading) return <Centered>Loading…</Centered>;
  if (!user) return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  if (admin && !isAdmin) return <Navigate to="/" replace />;
  if (!admin && isAdmin) return <Navigate to="/admin" replace />; // admins have no customer account
  return children;
}

// Cart and checkout: open to guests and customers, but an admin can't buy, so they go to /admin
function NoAdmin({ children }) {
  const { loading, isAdmin } = useAuth();
  if (loading) return <Centered>Loading…</Centered>;
  if (isAdmin) return <Navigate to="/admin" replace />;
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
                <Route path="/cart" element={<NoAdmin><Cart /></NoAdmin>} />
                <Route path="/checkout" element={<NoAdmin><Checkout /></NoAdmin>} />
                <Route path="/login" element={<Auth mode="login" />} />
                <Route path="/signup" element={<Auth mode="signup" />} />
                <Route path="/account" element={<Protected><Account /></Protected>} />
                <Route path="/admin" element={<Protected admin><Admin /></Protected>} />
                <Route path="/info/:slug" element={<Info />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
            <Footer />
          </CartProvider>
        </AuthProvider>
      </ProductsProvider>
    </Router>
  );
}
