import React, { useEffect, useRef } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { useState } from 'react';
import gsap from 'gsap';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    gsap.from(headerRef.current, {
      y: -100,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    });
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="header" ref={headerRef}>
      <div className="container">
        <div className="header-content">
          <div className="logo">VERTEX STD</div>
          
          <nav className={`nav ${mobileMenuOpen ? 'nav-open' : ''}`}>
            <a onClick={() => scrollToSection('hero')} className="nav-link">Beranda</a>
            <a onClick={() => scrollToSection('portfolio')} className="nav-link">Portfolio</a>
            <a onClick={() => scrollToSection('services')} className="nav-link">Layanan</a>
            <a onClick={() => scrollToSection('contact')} className="nav-link">Tentang Kami</a>
            <button className="btn btn-primary" onClick={() => scrollToSection('contact')}>
              Mulai Proyek
            </button>
          </nav>

          <button 
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
