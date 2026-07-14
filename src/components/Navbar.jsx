import { useState, useEffect } from 'react';
import { Menu, X, Star, Users, DollarSign, Flame } from 'lucide-react';
import './Navbar.css';

const navLinks = [
  { label: 'Training', href: '#how-it-works' },
  { label: 'Results', href: '#results' },
  { label: 'Join Now', href: '#pricing' }
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileOpen]);

  return (
    <>
      {/* Top Warning Banner */}
      <div className="top-banner">
        <Flame size={16} />
        <span>SEATS NORMALLY <span className="strikethrough">$997</span> — FREE • LIMITED FREE SEATS AVAILABLE</span>
        <Flame size={16} />
      </div>

      {/* Stats Bar */}
      <div className="stats-bar">
        <div className="stats-bar__item">
          <Star size={14} className="stats-bar__icon text-gold" fill="#F59E0B" color="#F59E0B" />
          <strong>4.9 Rating</strong> — 89 Verified Reviews
        </div>
        <div className="stats-bar__item">
          <Users size={14} className="stats-bar__icon text-gray" />
          <strong>200+</strong> Student Case Studies
        </div>
        <div className="stats-bar__item">
          <DollarSign size={14} className="stats-bar__icon text-green" />
          <strong>$2M+</strong> in Commissions Collected
        </div>
      </div>

      <nav className="navbar" id="navbar">
        <div className="navbar__inner">
          
          <div className="logo-container">
            <img src="https://theltvgame.com/vert_red.png" alt="The LTV Game" className="navbar__logo" />
          </div>

          <div className={`navbar__links ${mobileOpen ? 'navbar__links--open' : ''}`}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="navbar__link"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#pricing"
              className="btn btn--orange btn--sm navbar__cta-mobile"
              onClick={() => setMobileOpen(false)}
            >
              Claim My Spot
            </a>
          </div>

          <div className="navbar__actions">
            <button
              className="navbar__hamburger"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={28} color="white" /> : <Menu size={28} color="white" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="navbar__overlay" onClick={() => setMobileOpen(false)} />
        )}
      </nav>
    </>
  );
}
