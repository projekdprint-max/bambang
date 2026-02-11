import React, { useRef, useEffect } from 'react';
import { FiPlay, FiMessageCircle } from 'react-icons/fi';
import gsap from 'gsap';

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const elements = heroRef.current.querySelectorAll('.hero-badge, .hero-title, .hero-subtitle, .hero-buttons');
    
    gsap.from(elements, {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
      delay: 0.5
    });
  }, []);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero" ref={heroRef}>
      <div className="container">
        <div className="hero-content">
          <div className="hero-badge">
            PEMENANG PENGHARGAAN STUDIO CGI
          </div>
          
          <h1 className="hero-title">
            Mewujudkan<br />
            Imajinasi <span className="gradient-text">Digital</span>
          </h1>
          
          <p className="hero-subtitle">
            Kami adalah studio animasi 3D yang berfokus pada penciptaan visual,<br />
            character rigging, dan efek visual tingkat lanjut untuk brand masa depan.
          </p>
          
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={scrollToContact}>
              <FiPlay />
              Lihat Showreel
            </button>
            <button className="btn btn-secondary" onClick={scrollToContact}>
              Konsultasi Gratis
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
