import { useEffect, useRef, useState } from 'react'
import { FiArrowRight, FiCheck, FiCopy, FiStar } from 'react-icons/fi'
import { useI18n } from '../../../features/language/useI18n.js'
import { buildSkillPath, shouldHandleClientNavigation } from '../../../features/skills/skillRouter.js'
import { copyTextToClipboard } from '../../../features/skills/skillsUtils.js'

const SkillCard = ({ skill, categoryLabel, onOpenSkill }) => {
  const [copyStatus, setCopyStatus] = useState('idle')
  const timerRef = useRef(null)
  const { t } = useI18n()

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current)
  }, [])

  const handleCopySkill = async () => {
    const result = await copyTextToClipboard(skill.skillMarkdown)
    setCopyStatus(result.ok ? 'copied' : 'error')
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setCopyStatus('idle'), 1800)
  }

  const handleOpenClick = (event) => {
    if (!shouldHandleClientNavigation(event)) return
    event.preventDefault()
    onOpenSkill(skill.slug)
  }

  const visibleAgents = skill.compatibleWith.slice(0, 3)
  const overflowCount = Math.max(0, skill.compatibleWith.length - visibleAgents.length)

  return (
    <article className={`skill-card ${skill.featured ? 'featured' : ''}`}>
      <div className="skill-card-top">
        <span className="skill-category-badge mono">{categoryLabel}</span>
        {skill.featured && (
          <span className="skill-featured-badge mono">
            <FiStar aria-hidden="true" />
            <span>{t('skills.featuredBadge')}</span>
          </span>
        )}
      </div>

      <h3 className="skill-card-title">{skill.title}</h3>
      <p className="skill-card-tagline">{skill.tagline}</p>

      <div className="skill-agent-chips" aria-label={t('skills.metaCompatible')}>
        {visibleAgents.map((agent) => (
          <span className="skill-agent-chip mono" key={agent}>
            {agent}
          </span>
        ))}
        {overflowCount > 0 && (
          <span className="skill-agent-chip mono">+{overflowCount}</span>
        )}
      </div>

      {skill.demoMedia?.src && (
        <div className="skill-card-preview">
          <div className="skill-card-preview-frame">
            <img
              alt={skill.demoMedia.alt}
              className={`skill-demo-img ${skill.demoMedia.pixelated ? 'is-pixelated' : ''}`}
              decoding="async"
              loading="lazy"
              src={skill.demoMedia.src}
            />
          </div>
          <div className="skill-card-preview-meta">
            <span className="skill-demo-badge mono">
              {skill.demoMedia.badge || t('skills.demoPreviewLabel')}
            </span>
            <span className="skill-card-preview-hint mono">
              {t('skills.demoPreviewHint')}
            </span>
            {skill.demoMedia.specs?.slice(0, 2).map((spec) => (
              <div className="skill-card-preview-spec mono" key={spec.label}>
                <span className="demo-spec-label">{spec.label}</span>
                <span className="demo-spec-value">{spec.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="skill-install-preview mono" title={skill.installPath}>
        {skill.installPath}
      </div>

      <div className="skill-card-actions">
        <button
          className={`skill-copy-btn mono ${copyStatus === 'copied' ? 'is-copied' : ''} ${copyStatus === 'error' ? 'is-error' : ''}`}
          onClick={handleCopySkill}
          type="button"
        >
          {copyStatus === 'copied' ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
          <span>
            {copyStatus === 'copied'
              ? t('skills.copied')
              : copyStatus === 'error'
                ? t('skills.copyFailed')
                : t('skills.copySkillMd')}
          </span>
        </button>

        <a
          className="skill-open-link mono"
          href={buildSkillPath(skill.slug)}
          onClick={handleOpenClick}
        >
          <span>{t('skills.openGuide')}</span>
          <FiArrowRight aria-hidden="true" />
        </a>
      </div>
    </article>
  )
}

export default SkillCard
