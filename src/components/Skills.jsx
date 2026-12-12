import { motion } from 'framer-motion';
import {
  Code2,
  Compass,
  Figma,
  FileSpreadsheet,
  GitBranch,
  Layout,
  Palette,
  PenTool,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
} from 'lucide-react';
import { designSkills, toolStack } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Skills.css';

const SKILL_ICONS = [
  Layout,
  Compass,
  Users,
  GitBranch,
  Figma,
  ShieldCheck,
  Palette,
  Smartphone,
];

const TOOL_ICONS = {
  Figma: Figma,
  FigJam: PenTool,
  Miro: Sparkles,
  Canva: Palette,
  'Google Forms': FileSpreadsheet,
  'HTML & CSS': Code2,
  'Dart & Flutter': Smartphone,
  'Java & Algorithms': GitBranch,
};

export default function Skills() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Capabilities &amp; Craft</span>
          <h2 className="section-title">
            Skills &amp; <span className="editorial-italic">Design Tools</span>
          </h2>
          <p className="section-subtitle">
            Core UI/UX disciplines and technical foundations grounded in training, research, and
            real case studies.
          </p>
        </div>

        <div className="skills-layout">
          {/* Design Skills Grid */}
          <div className="skills-column">
            <h3 className="skills-group-heading">Design Capabilities</h3>
            <div className="design-skills-grid">
              {designSkills.map((skill, idx) => {
                const Icon = SKILL_ICONS[idx % SKILL_ICONS.length];
                return (
                  <motion.div
                    key={skill.name}
                    className="skill-card glass-card"
                    initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.04,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <div className="skill-card__icon">
                      <Icon size={18} />
                    </div>
                    <h4>{skill.name}</h4>
                    <p>{skill.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Verified Tools & Technical Stack */}
          <div className="skills-column">
            <h3 className="skills-group-heading">Tools &amp; Technical Foundations</h3>
            <div className="tools-grid">
              {toolStack.map((tool, idx) => {
                const ToolIcon = TOOL_ICONS[tool.name] || Sparkles;
                return (
                  <motion.div
                    key={tool.name}
                    className="tool-card glass-card"
                    initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <div className="tool-card__top">
                      <span
                        className="tool-card__badge"
                        style={{ '--tool-accent': tool.accent }}
                      >
                        <ToolIcon size={18} />
                      </span>
                      <span className="tool-card__pulse" aria-hidden="true" />
                    </div>

                    <div className="tool-card__info">
                      <h4>{tool.name}</h4>
                      <span className="tool-card__category">{tool.category}</span>
                    </div>

                    <span className="tool-card__evidence">{tool.evidence}</span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
