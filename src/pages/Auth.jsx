import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';
import { authMessage, useAuth } from '../context/AuthContext';
import './Auth.css';

// Login and Sign Up share this page: <Auth mode="login" /> or <Auth mode="signup" />
export default function Auth({ mode }) {
  const isSignup = mode === 'signup';
  const { user, loading, isAdmin, login, signUp, resetPassword } = useAuth();
  const location = useLocation();
  const from = location.state?.from;

  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [busy, setBusy] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  // Signed in (also right after the form below succeeds): once the role is known, admins always go
  // to the admin panel; customers go to the page they wanted, else their account page
  if (!loading && user) return <Navigate to={isAdmin ? '/admin' : (from && from !== '/admin' ? from : '/account')} replace />;

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setInfo('');
    if (isSignup && form.name.trim().length < 2) return setError('Please enter your name.');
    if (form.password.length < 6) return setError('Password must be at least 6 characters.');
    setBusy(true);
    try {
      // no navigate() here: the redirect above runs as soon as the role has loaded
      if (isSignup) await signUp(form.name.trim(), form.email.trim(), form.password);
      else await login(form.email.trim(), form.password);
    } catch (err) {
      setError(authMessage(err));
      setBusy(false);
    }
  };

  const forgot = async () => {
    setError(''); setInfo('');
    if (!form.email.trim()) return setError('Type your email above first, then click “Forgot password?”.');
    try {
      await resetPassword(form.email.trim());
      setInfo('Password reset email sent. Check your inbox.');
    } catch (err) {
      setError(authMessage(err));
    }
  };

  return (
    <main>
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: isSignup ? 'Sign Up' : 'Log In' }]} />
      <div className="container">
        <form className="auth" onSubmit={submit} noValidate>
          <h1 className="auth__title display">{isSignup ? 'Create account' : 'Welcome back'}</h1>
          <p className="auth__sub">
            {isSignup ? 'Sign up to track your orders and check out faster.' : 'Log in to see your orders.'}
          </p>

          {isSignup && (
            <label className="field">
              <span>Full name</span>
              <input value={form.name} onChange={set('name')} autoComplete="name" placeholder="Your name" />
            </label>
          )}
          <label className="field">
            <span>Email</span>
            <input type="email" value={form.email} onChange={set('email')} autoComplete="email" placeholder="Your email address" />
          </label>
          <label className="field">
            <span>Password</span>
            <input
              type="password" value={form.password} onChange={set('password')}
              autoComplete={isSignup ? 'new-password' : 'current-password'} placeholder="At least 6 characters"
            />
          </label>

          {error && <p className="auth__msg is-error" role="alert">{error}</p>}
          {info && <p className="auth__msg is-ok" role="status">{info}</p>}

          <button className="btn btn--black auth__submit" type="submit" disabled={busy}>
            {busy ? 'Please wait…' : isSignup ? 'Sign Up' : 'Log In'}
          </button>

          {!isSignup && <button type="button" className="auth__link" onClick={forgot}>Forgot password?</button>}

          <p className="auth__switch">
            {isSignup ? 'Already have an account? ' : 'New to SHOP.CO? '}
            <Link to={isSignup ? '/login' : '/signup'} state={location.state}>{isSignup ? 'Log In' : 'Create an account'}</Link>
          </p>
        </form>
      </div>
    </main>
  );
}
