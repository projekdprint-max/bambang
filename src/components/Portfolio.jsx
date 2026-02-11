import React, { useRef, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation } from 'swiper/modules';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

gsap.registerPlugin(ScrollTrigger);

const Portfolio = () => {
  const sectionRef = useRef(null);

  const projects = [
    {
      id: 1,
      title: 'Cyberpunk Headset',
      category: 'Product Reveal',
      image: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=800&h=600&fit=crop',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      id: 2,
      title: 'Liquid Gold',
      category: 'Simulation',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    {
      id: 3,
      title: 'Neo-Tokyo Pilot',
      category: 'Character Design',
      image: 'https://images.unsplash.com/photo-1618556450994-a6a128ef0d9d?w=800&h=600&fit=crop',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      id: 4,
      title: 'Space Explorer',
      category: 'Animation',
      image: 'https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?w=800&h=600&fit=crop',
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    },
    {
      id: 5,
      title: 'Rocket Launch',
      category: 'VFX',
      image: 'https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=800&h=600&fit=crop',
      gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)'
    },
    {
      id: 6,
      title: 'Fantasy World',
      category: '3D Environment',
      image: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&h=600&fit=crop',
      gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
    }
  ];

  useEffect(() => {
    gsap.from(sectionRef.current.querySelector('.section-header'), {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    });
  }, []);

  return (
    <section id="portfolio" className="portfolio" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Karya Terbaru</h2>
          <p className="section-subtitle">
            Eksplorasi visual dari proyek komersial dan kreatif kami.
          </p>
        </div>

        {/* Desktop Grid */}
        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <div 
              key={project.id} 
              className="portfolio-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="portfolio-card-image">
                <img src={project.image} alt={project.title} />
                <div className="portfolio-card-overlay" style={{ background: project.gradient }} />
              </div>
              <div className="portfolio-card-content">
                <span className="portfolio-card-category">{project.category}</span>
                <h3 className="portfolio-card-title">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="portfolio-carousel">
          <Swiper
            slidesPerView={1}
            spaceBetween={20}
            pagination={{ clickable: true }}
            navigation={true}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
            }}
            modules={[Pagination, Navigation]}
          >
            {projects.map((project) => (
              <SwiperSlide key={project.id}>
                <div className="portfolio-card">
                  <div className="portfolio-card-image">
                    <img src={project.image} alt={project.title} />
                    <div className="portfolio-card-overlay" style={{ background: project.gradient }} />
                  </div>
                  <div className="portfolio-card-content">
                    <span className="portfolio-card-category">{project.category}</span>
                    <h3 className="portfolio-card-title">{project.title}</h3>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="portfolio-footer">
          <a href="#portfolio" className="link-arrow">
            Lihat Semua Proyek →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
