import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { projectsData } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import ProjectModal from './ProjectModal';
import './Projects.css';

const FILTERS = ['All Projects', 'UI/UX Design', 'Visual Design'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All Projects');
  const [selectedProject, setSelectedProject] = useState(null);
  const reducedMotion = useReducedMotion();

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All Projects') return projectsData;
    return projectsData.filter((project) => project.filterTag === activeFilter);
  }, [activeFilter]);

  const handleNavigateModal = (direction) => {
    if (!selectedProject) return;
    const currentIndex = filteredProjects.findIndex((p) => p.id === selectedProject.id);
    if (currentIndex === -1) return;
    const nextIndex =
      (currentIndex + direction + filteredProjects.length) % filteredProjects.length;
    setSelectedProject(filteredProjects[nextIndex]);
  };

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <span className="eyebrow">Selected Work</span>
            <h2 className="section-title">
              Curated <span className="editorial-italic">Case Studies</span> &amp; Visual Craft
            </h2>
          </div>

          <div className="project-filters" role="tablist" aria-label="Filter projects by category">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-pill ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-bg"
                      className="filter-pill__bg"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="filter-pill__label">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="projects-showcase">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isFeature =
                activeFilter === 'All Projects' ? index < 2 : index === 0;
              const isReversed = index % 2 === 1;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={reducedMotion ? false : { opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className={`project-card glass-card ${
                    isFeature ? 'project-card--feature' : 'project-card--editorial'
                  } ${isReversed ? 'is-reversed' : ''}`}
                  data-cursor="project"
                  onClick={() => setSelectedProject(project)}
                  tabIndex={0}
                  role="button"
                  aria-label={`Open details for ${project.title}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                >
                  <div className="project-card__media">
                    <div className="project-card__image-wrap">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="lazy"
                        className="project-card__image"
                      />
                    </div>
                    <span className="project-card__index">{project.number}</span>
                    <span className="project-card__badge">{project.category}</span>
                  </div>

                  <div className="project-card__body">
                    <div className="project-card__meta">
                      <span className="project-card__context">{project.context}</span>
                    </div>

                    <div className="project-card__titles">
                      <h3 className="project-card__title">{project.title}</h3>
                      <p className="project-card__subtitle">{project.subtitle}</p>
                    </div>

                    <p className="project-card__desc">{project.shortDescription}</p>

                    <div className="project-card__footer">
                      <div className="project-card__tools">
                        {project.tools.slice(0, 4).map((tool) => (
                          <span key={tool} className="tool-chip">
                            {tool}
                          </span>
                        ))}
                      </div>

                      <span className="project-card__cta">
                        <Sparkles size={14} />
                        <span>Case Details</span>
                        <ArrowUpRight size={16} />
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPrev={() => handleNavigateModal(-1)}
        onNext={() => handleNavigateModal(1)}
        canNavigate={filteredProjects.length > 1}
      />
    </section>
  );
}
