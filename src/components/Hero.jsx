import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Heart,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { lazy, Suspense, useState } from 'react';
import { designerProfile } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import MagneticButton from './MagneticButton';
import './Hero.css';

const Hero3DCanvas = lazy(() => import('./Hero3DCanvas'));

export default function Hero({ theme }) {
  const reducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0 });

  const handleStageMove = (e) => {
    if (reducedMotion || window.innerWidth < 900) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -ny * 12,
      ry: nx * 14,
      px: nx * 18,
      py: ny * 18,
    });
  };

  const handleStageLeave = () => {
    setTilt({ rx: 0, ry: 0, px: 0, py: 0 });
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-ambient" aria-hidden="true">
        <div className="hero-orb hero-orb--one" />
        <div className="hero-orb hero-orb--two" />
        <div className="hero-grid-bg" />
      </div>

      <div className="container hero-layout">
        {/* Left Editorial Column */}
        <div className="hero-copy">
          <motion.div
            className="hero-availability"
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="availability-dot" aria-hidden="true" />
            <span>{designerProfile.availability}</span>
          </motion.div>

          <motion.div
            className="hero-identity"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="hero-name">{designerProfile.name}</span>
            <span className="hero-divider" aria-hidden="true">
              /
            </span>
            <span className="hero-role">{designerProfile.title}</span>
          </motion.div>

          <motion.h1
            className="hero-headline"
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          >
            Designing Digital Experiences That{' '}
            <span className="hero-headline__accent">Inspire.</span>
          </motion.h1>

          <motion.p
            className="hero-subtitle"
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {designerProfile.subtitle} {designerProfile.intro}
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <MagneticButton as="a" href="#projects" className="btn btn-primary">
              <span>Explore My Work</span>
              <ArrowUpRight size={18} />
            </MagneticButton>

            <MagneticButton
              as="a"
              href={designerProfile.cvUrl}
              download="Sara-Elsayed-CV.pdf"
              className="btn btn-secondary"
            >
              <Download size={17} />
              <span>Download CV</span>
            </MagneticButton>
          </motion.div>

          <motion.div
            className="hero-meta-row"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.38 }}
          >
            <div className="hero-socials" aria-label="Social media profiles">
              {designerProfile.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hero-social-link"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
            <span className="hero-location">{designerProfile.location}</span>
          </motion.div>
        </div>

        {/* Right Interactive 3D Composition */}
        <motion.div
          className="hero-stage"
          onMouseMove={handleStageMove}
          onMouseLeave={handleStageLeave}
          initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <Suspense fallback={null}>
            <Hero3DCanvas theme={theme} />
          </Suspense>

          <div
            className="hero-3d-layers"
            style={{
              transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            {/* Layered Mobile UI Card: Raha */}
            <div
              className="floating-ui-card floating-ui-card--phone"
              style={{
                transform: `translate3d(${tilt.px * 0.9}px, ${tilt.py * 0.9}px, 55px)`,
              }}
            >
              <div className="mini-phone-notch" />
              <div className="mini-phone-header">
                <span className="mini-pill">Raha UI</span>
                <Heart size={13} className="mini-heart" />
              </div>
              <div className="mini-phone-hero">
                <Sparkles size={14} />
                <strong>Safe & Calm Care</strong>
                <span>Licensed Therapists · AI Companion</span>
              </div>
              <div className="mini-phone-rows">
                <div className="mini-row">
                  <span className="mini-avatar" />
                  <div>
                    <p>Therapist Discovery</p>
                    <small>User-Centered Flow</small>
                  </div>
                </div>
                <div className="mini-row">
                  <span className="mini-avatar mini-avatar--alt" />
                  <div>
                    <p>Emergency SOS</p>
                    <small>Accessible Support</small>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Design System / Color Card */}
            <div
              className="floating-ui-card floating-ui-card--tokens"
              style={{
                transform: `translate3d(${-tilt.px * 0.65}px, ${-tilt.py * 0.65}px, 85px)`,
              }}
            >
              <div className="token-card__top">
                <Layers size={14} />
                <span>Design Tokens</span>
              </div>
              <div className="token-swatches">
                <span style={{ background: '#7775E8' }} title="#7775E8" />
                <span style={{ background: '#5653C7' }} title="#5653C7" />
                <span style={{ background: '#E9E8FF' }} title="#E9E8FF" />
              </div>
              <small>Figma · Prototype Ready</small>
            </div>

            {/* Floating Security-Aware UX Card */}
            <div
              className="floating-ui-card floating-ui-card--security"
              style={{
                transform: `translate3d(${tilt.px * 0.55}px, ${-tilt.py * 0.5}px, 40px)`,
              }}
            >
              <div className="security-card__icon">
                <ShieldCheck size={16} />
              </div>
              <div>
                <strong>Security-Aware UX</strong>
                <span>Clarity & Low Cognitive Load</span>
              </div>
            </div>

            {/* Floating Figma-style Cursor Tag */}
            <div
              className="floating-designer-tag"
              aria-hidden="true"
              style={{
                transform: `translate3d(${-tilt.px * 1.1}px, ${tilt.py * 0.8}px, 95px)`,
              }}
            >
              <span className="floating-designer-tag__arrow" />
              <span>Sara · Figma</span>
            </div>
          </div>
        </motion.div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to About section">
        <span className="scroll-cue__label">Scroll</span>
        <span className="scroll-cue__circle">
          <ArrowDown size={15} />
        </span>
      </a>
    </section>
  );
}
