import { motion } from 'framer-motion';
import { Compass, Layers, PenTool, Rocket } from 'lucide-react';
import { useState } from 'react';
import { processSteps } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Process.css';

const STEP_ICONS = [Compass, Layers, PenTool, Rocket];

export default function Process() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  return (
    <section id="process" className="section process-section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Design Workflow</span>
          <h2 className="section-title">
            A Structured <span className="editorial-italic">Design Process</span>
          </h2>
          <p className="section-subtitle">
            From early user discovery to refined interactive deliverables, every stage keeps clarity
            and real human needs at the center.
          </p>
        </div>

        <div className="process-track">
          <div className="process-connector" aria-hidden="true">
            <motion.div
              className="process-connector__fill"
              animate={{
                width: `${((activeIndex + 1) / processSteps.length) * 100}%`,
              }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          <div className="process-grid">
            {processSteps.map((item, idx) => {
              const Icon = STEP_ICONS[idx % STEP_ICONS.length];
              const isActive = activeIndex === idx;
              return (
                <motion.button
                  key={item.step}
                  type="button"
                  className={`process-card glass-card ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <div className="process-card__top">
                    <span className="process-card__num">{item.step}</span>
                    <span className="process-card__icon">
                      <Icon size={18} />
                    </span>
                  </div>

                  <h3 className="process-card__title">{item.title}</h3>
                  <p className="process-card__summary">{item.summary}</p>
                  <p className="process-card__details">{item.details}</p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
