import { motion } from 'framer-motion'
import { useI18n } from '../../features/language/useI18n.js'

const ProjectCard = ({ project, onSelect }) => {
  const { t } = useI18n()

  return (
    <motion.button
      type="button"
      className="project-card"
      onClick={() => onSelect(project.id)}
      whileHover={{ y: -6 }}
    >
      <span className="card-content">
        <span className="card-meta">
          <span className="mono">{project.category}</span>
          <span className="project-archive-label">
            {project.visibility === 'private'
              ? t('projects.visibilityPrivate')
              : t('projects.visibilityPublic')}
          </span>
        </span>
        <span className="project-title">{project.title}</span>
        <span className="project-role">{project.role}</span>
        <span className="project-summary">{project.summary}</span>
        <span className="project-evidence">
          {project.evidence.map((item) => <span key={item}>{item}</span>)}
        </span>
        <span className="tech-tags">
          {project.tech.map((item) => <span key={item} className="tech-tag">{item}</span>)}
        </span>
        {project.visibility === 'private' && (
          <span className="project-privacy-status">{t('projects.privateBrief')}</span>
        )}
        <span className="click-hint mono">{t('projects.viewCaseStudy')}</span>
      </span>
    </motion.button>
  )
}

export default ProjectCard
