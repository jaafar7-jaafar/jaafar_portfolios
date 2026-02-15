import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import './Navbar.css';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [indicatorStyle, setIndicatorStyle] = useState({});
  const navRef = useRef(null);
  const linkRefs = useRef({});

  // Scroll detection
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      // Active section detection
      const sections = navLinks.map(l => l.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Indicator position
  useEffect(() => {
    const activeEl = linkRefs.current[activeSection];
    if (activeEl && navRef.current) {
      const navRect = navRef.current.getBoundingClientRect();
      const elRect = activeEl.getBoundingClientRect();
      setIndicatorStyle({
        left: elRect.left - navRect.left + 'px',
        width: elRect.width + 'px',
      });
    }
  }, [activeSection]);

  const handleNavClick = (href, e) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMenuOpen(false);
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
        <div className="navbar-inner">
          {/* Logo */}
          <a
            href="#home"
            className="navbar-logo"
            onClick={(e) => handleNavClick('#home', e)}
          >
            <span className="logo-bracket">&lt;</span>
            <span className="logo-name">Jaafar</span>
            <span className="logo-bracket">/&gt;</span>
          </a>

          {/* Desktop Links */}
          <div className="navbar-links-wrapper" ref={navRef}>
            <ul className="navbar-links">
              {navLinks.map(link => {
                const sectionId = link.href.replace('#', '');
                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      ref={el => (linkRefs.current[sectionId] = el)}
                      className={`nav-link ${activeSection === sectionId ? 'active' : ''}`}
                      onClick={(e) => handleNavClick(link.href, e)}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            {/* Sliding indicator */}
            <div className="nav-indicator" style={indicatorStyle} />
          </div>

          {/* CTA Button */}
          <a
            href="#contact"
            className="navbar-cta"
            onClick={(e) => handleNavClick('#contact', e)}
          >
            <span>Hire Me</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>

          {/* Hamburger */}
          <button
            className={`navbar-hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-bg" onClick={() => setMenuOpen(false)} />
        <div className="mobile-menu-panel">
          <ul className="mobile-nav-links">
            {navLinks.map((link, i) => (
              <li
                key={link.label}
                style={{ animationDelay: `${i * 0.07 + 0.1}s` }}
                className={menuOpen ? 'slide-in' : ''}
              >
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(link.href, e)}
                >
                  <span className="mobile-link-num">0{i + 1}.</span>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="mobile-cta"
            onClick={(e) => handleNavClick('#contact', e)}
          >
            Hire Me
          </a>
        </div>
      </div>
    </>
  );
}