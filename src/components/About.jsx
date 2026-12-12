import { motion } from 'framer-motion';
import { Globe, MapPin, Shield } from 'lucide-react';
import { aboutContent, designerProfile } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './About.css';

export default function About() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="about" className="section about-section">
      <div className="container about-grid">
        {/* Editorial Portrait Frame */}
        <motion.div
          className="about-visual"
          initial={reducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="portrait-frame-backdrop" aria-hidden="true" />
          <div className="portrait-frame">
            <img
              src={designerProfile.portrait}
              alt={`Portrait of ${designerProfile.name}, ${designerProfile.title}`}
              className="portrait-image"
              loading="lazy"
            />
            <div className="portrait-frame__overlay" />
          </div>

          <div className="about-float-badge glass-card">
            <MapPin size={16} className="about-float-badge__icon" />
            <div>
              <strong>{designerProfile.location}</strong>
              <span>{designerProfile.title}</span>
            </div>
          </div>

          <div className="about-security-pill glass-card">
            <Shield size={15} />
            <span>UI/UX + Cybersecurity Interest</span>
          </div>
        </motion.div>

        {/* Editorial Bio & Highlights */}
        <motion.div
          className="about-content"
          initial={reducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="eyebrow">{aboutContent.eyebrow}</span>
          <h2 className="section-title">
            Designing with <span className="editorial-italic">empathy</span>, clarity, and
            security in mind.
          </h2>

          <div className="about-paragraphs">
            {aboutContent.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>

          <div className="about-languages">
            <span className="about-languages__label">
              <Globe size={15} />
              <span>Languages</span>
            </span>
            <div className="about-languages__pills">
              {designerProfile.languages.map((lang) => (
                <span key={lang.name} className="language-pill">
                  <strong>{lang.name}</strong>
                  <small>{lang.level}</small>
                </span>
              ))}
            </div>
          </div>

          <div className="about-highlights">
            {aboutContent.highlights.map((item) => (
              <article key={item.label} className="highlight-card glass-card">
                <span className="highlight-card__label">{item.label}</span>
                <h3 className="highlight-card__value">{item.value}</h3>
                <p className="highlight-card__detail">{item.detail}</p>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
