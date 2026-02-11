import React, { useRef, useEffect } from 'react';
import { FiBox, FiActivity, FiZap, FiFilm } from 'react-icons/fi';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const sectionRef = useRef(null);

  const services = [
    {
      icon: <FiBox />,
      title: '3D Modeling',
      description: 'Pembuatan aset 3D berkualitas tinggi untuk game, film, dan visualisasi produk dengan detail fotorealistik.'
    },
    {
      icon: <FiActivity />,
      title: 'Animation & Rigging',
      description: 'Menghadirkan karakter dan objek dengan gerakan yang natural, ekspresif, dan dinamis.'
    },
    {
      icon: <FiZap />,
      title: 'VFX & Compositing',
      description: 'Efek visual spektakuler, partikel, ledakan, dan integrasi CGI ke dalam footage live-action.'
    },
    {
      icon: <FiFilm />,
      title: 'Motion Graphics',
      description: 'Desain gerak untuk iklan, branding identitas, dan konten media sosial yang menarik perhatian.'
    }
  ];

  useEffect(() => {
    const cards = sectionRef.current.querySelectorAll('.service-card');
    
    gsap.from(cards, {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 70%',
      },
      y: 60,
      opacity: 0,
      duration: 0.6,
      stagger: 0.15,
      ease: 'power3.out'
    });
  }, []);

  return (
    <section id="services" className="services" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Layanan Studio</h2>
          <p className="section-subtitle">
            Kami menggabungkan seni dan teknologi untuk memberikan solusi visual terbaik.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
