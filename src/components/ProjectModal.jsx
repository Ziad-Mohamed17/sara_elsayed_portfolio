import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Info,
  Layers,
  Target,
  X,
} from 'lucide-react';
import { useEffect } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './ProjectModal.css';

export default function ProjectModal({
  project,
  onClose,
  onPrev,
  onNext,
  canNavigate,
}) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && canNavigate) onPrev();
      if (e.key === 'ArrowRight' && canNavigate) onNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, onPrev, onNext, canNavigate]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            className="project-modal"
            initial={reducedMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Bar */}
            <div className="project-modal__header">
              <div className="project-modal__header-meta">
                <span className="project-modal__number">{project.number}</span>
                <span className="project-modal__category">{project.category}</span>
                <span className="project-modal__context">{project.context}</span>
              </div>

              <div className="project-modal__controls">
                {canNavigate && (
                  <>
                    <button
                      type="button"
                      className="modal-icon-btn"
                      onClick={onPrev}
                      aria-label="Previous project"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      className="modal-icon-btn"
                      onClick={onNext}
                      aria-label="Next project"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  className="modal-icon-btn modal-icon-btn--close"
                  onClick={onClose}
                  aria-label="Close project details"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="project-modal__scroll">
              <div className="project-modal__hero">
                <div className="project-modal__headline">
                  <h2 id="modal-project-title">{project.title}</h2>
                  <p className="project-modal__subtitle">{project.subtitle}</p>
                </div>

                <div className="project-modal__image-stage">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="project-modal__image"
                  />
                </div>
              </div>

              <div className="project-modal__content">
                <div className="modal-section">
                  <h3>Project Overview</h3>
                  <p>{project.overview}</p>
                </div>

                <div className="modal-two-col">
                  <div className="modal-panel">
                    <div className="modal-panel__title">
                      <Target size={16} />
                      <h4>Design Objectives</h4>
                    </div>
                    <ul>
                      {project.objectives.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="modal-panel">
                    <div className="modal-panel__title">
                      <Compass size={16} />
                      <h4>Design Approach</h4>
                    </div>
                    <ul>
                      {project.approach.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="modal-two-col">
                  <div className="modal-panel">
                    <div className="modal-panel__title">
                      <Layers size={16} />
                      <h4>Key Design Features</h4>
                    </div>
                    <ul>
                      {project.features.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="modal-panel modal-panel--tools">
                    <h4>Tools &amp; Craft</h4>
                    <div className="modal-tools-list">
                      {project.tools.map((tool) => (
                        <span key={tool} className="tool-chip">
                          {tool}
                        </span>
                      ))}
                    </div>

                    <div className="modal-transparency-note">
                      <Info size={16} />
                      <p>
                        <strong>Scope &amp; Verification Note:</strong> {project.missingInfoNote}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
