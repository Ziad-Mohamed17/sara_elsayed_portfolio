import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { educationAndCertifications } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Education.css';

export default function Education() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="education" className="section education-section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Background &amp; Credentials</span>
          <h2 className="section-title">
            Education &amp; <span className="editorial-italic">Certifications</span>
          </h2>
          <p className="section-subtitle">
            Academic foundations in computer &amp; information sciences paired with intensive
            practical UI/UX training.
          </p>
        </div>

        <div className="timeline">
          {educationAndCertifications.map((entry, idx) => {
            const isAcademic = entry.type.toLowerCase().includes('university');
            return (
              <motion.article
                key={entry.title}
                className="timeline-item"
                initial={reducedMotion ? false : { opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <div className="timeline-marker" aria-hidden="true">
                  {isAcademic ? <GraduationCap size={17} /> : <Award size={17} />}
                </div>

                <div className="timeline-card glass-card">
                  <div className="timeline-card__meta">
                    <span className="timeline-badge">{entry.type}</span>
                    <span className="timeline-duration">{entry.duration}</span>
                  </div>
                  <h3 className="timeline-card__title">{entry.title}</h3>
                  <p className="timeline-card__institution">{entry.institution}</p>
                  <p className="timeline-card__desc">{entry.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
