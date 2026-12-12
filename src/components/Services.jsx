import { motion } from 'framer-motion';
import {
  Compass,
  GitBranch,
  Globe,
  Layout,
  Palette,
  Smartphone,
} from 'lucide-react';
import { servicesData } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Services.css';

const SERVICE_ICONS = [
  Layout,
  Compass,
  Smartphone,
  GitBranch,
  Globe,
  Palette,
];

function ServiceCard({ service, index, Icon, reducedMotion }) {
  const handleMouseMove = (e) => {
    if (reducedMotion || window.innerWidth < 900) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    e.currentTarget.style.transform = `perspective(900px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-4px)`;
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <motion.article
      className="service-card glass-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: index * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <div className="service-card__head">
        <span className="service-card__icon">
          <Icon size={20} />
        </span>
        <span className="service-card__idx">0{index + 1}</span>
      </div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
    </motion.article>
  );
}

export default function Services() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="services" className="section services-section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">How I Can Help</span>
          <h2 className="section-title">
            Focused Design <span className="editorial-italic">Services</span>
          </h2>
          <p className="section-subtitle">
            Thoughtful interface and experience design tailored for mobile applications, web
            products, and visual brand storytelling.
          </p>
        </div>

        <div className="services-grid">
          {servicesData.map((service, idx) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={idx}
              Icon={SERVICE_ICONS[idx % SERVICE_ICONS.length]}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
