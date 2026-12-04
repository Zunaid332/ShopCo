import { useState } from 'react';
import { Link } from 'react-router-dom';
import closeIcon from '../assets/icons/close.svg';
import './Header.css';

export default function TopBar() {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <div className="topbar">
      <p className="topbar__text">
        Sign up and get 20% off to your first order. <Link to="/signup">Sign Up Now</Link>
      </p>
      <button className="topbar__close" aria-label="Close banner" onClick={() => setOpen(false)}>
        <img src={closeIcon} alt="" width="20" height="20" />
      </button>
    </div>
  );
}
