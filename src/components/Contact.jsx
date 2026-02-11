import React, { useState, useRef, useEffect } from 'react';
import { FiMail, FiMapPin, FiSend } from 'react-icons/fi';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    message: ''
  });

  useEffect(() => {
    gsap.from(sectionRef.current.querySelectorAll('.contact-content > *'), {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 70%',
      },
      x: -50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out'
    });

    gsap.from(sectionRef.current.querySelector('.contact-form'), {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 70%',
      },
      x: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Add form submission logic here
    alert('Terima kasih! Kami akan segera menghubungi Anda.');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="contact" ref={sectionRef}>
      <div className="container">
        <div className="contact-wrapper">
          <div className="contact-content">
            <h2 className="contact-title">
              Siap Membuat<br />
              <span className="gradient-text">Sesuatu yang Epik?</span>
            </h2>
            <p className="contact-subtitle">
              Beritahu kami tentang proyek Anda. Apakah itu iklan komersial, aset game,
              atau instalasi seni digital, kami siap membantu.
            </p>

            <div className="contact-info">
              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <FiMail />
                </div>
                <div>
                  <div className="contact-info-label">Email</div>
                  <div className="contact-info-value">hello@vertexstudio.id</div>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <FiMapPin />
                </div>
                <div>
                  <div className="contact-info-label">Lokasi</div>
                  <div className="contact-info-value">Jakarta Selatan, Indonesia</div>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Nama</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Nama Anda"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="email@anda.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="projectType">Jenis Proyek</label>
              <select
                id="projectType"
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
                required
              >
                <option value="">Pilih jenis proyek</option>
                <option value="3d-animation">3D Animation</option>
                <option value="product-visualization">Product Visualization</option>
                <option value="character-design">Character Design</option>
                <option value="vfx">VFX & Compositing</option>
                <option value="motion-graphics">Motion Graphics</option>
                <option value="other">Lainnya</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="message">Pesan</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Ceritakan detail proyek Anda..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary btn-block">
              <FiSend />
              Kirim Pesan
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
