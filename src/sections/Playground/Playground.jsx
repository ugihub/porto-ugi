import { useRef } from 'react'
import { MotionConfig, motion, useInView } from 'framer-motion'
import { FiSearch, FiX } from 'react-icons/fi'
import { useDispatch, useSelector } from 'react-redux'
import { aiSkills, skillCategories } from '../../data/aiSkillsContent.js'
import { localizeSkill, localizeSkillCategories } from '../../features/language/i18nUtils.js'
import { useI18n } from '../../features/language/useI18n.js'
import { resetFilters, setActiveCategory, setSearchQuery } from '../../features/skills/skillsSlice.js'
import { filterSkills } from '../../features/skills/skillsUtils.js'
import SkillCard from './components/SkillCard.jsx'
import { MOTION_PRESETS } from './playgroundTokens.js'
import './Playground.css'

const Playground = ({ onOpenSkill }) => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 })
  const dispatch = useDispatch()
  const { activeCategory, searchQuery } = useSelector((state) => state.skills)
  const { locale, t } = useI18n()

  const localizedCategories = localizeSkillCategories(skillCategories, locale)
  const localizedSkills = aiSkills.map((skill) => localizeSkill(skill, locale))
  const categoryLabels = Object.fromEntries(localizedCategories.map((cat) => [cat.id, cat.label]))
  const categoryCounts = localizedCategories.reduce((acc, cat) => {
    acc[cat.id] = cat.id === 'all'
      ? localizedSkills.length
      : localizedSkills.filter((skill) => skill.category === cat.id).length
    return acc
  }, {})

  const filteredSkills = filterSkills(localizedSkills, {
    category: activeCategory,
    query: searchQuery
  })

  return (
    <section className="playground section" id="playground" ref={sectionRef}>
      <div className="playground-bg-text" aria-hidden="true">{t('skills.watermark')}</div>
      <div className="playground-ambient-glow" aria-hidden="true" />

      <div className="container">
        <motion.header
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="playground-header"
          initial={{ opacity: 0, y: 32 }}
          transition={{ duration: 0.55 }}
        >
          <div className="header-left">
            <span className="section-tag">{t('skills.sectionTag')}</span>
            <h2 className="playground-title">
              <span className="title-row-white">{t('skills.titleWhite')}</span>
              <span className="title-row-gradient text-gradient">{t('skills.titleGradient')}</span>
            </h2>
          </div>

          <div className="playground-header-info">
            <p className="playground-desc mono">
              {t('skills.description')}
            </p>
            <div className="playground-premise-chip">
              <span className="premise-dot" />
              <span>
                {t('skills.catalogLabel')}{' '}
                <strong>{t('skills.catalogCount', { count: aiSkills.length })}</strong>
              </span>
            </div>
          </div>
        </motion.header>

        <MotionConfig reducedMotion="user">
          <div className="skills-controls">
            <div className="skills-filter-group" role="group" aria-label={t('skills.filterAria')}>
              {localizedCategories.map((category) => {
                const isActive = activeCategory === category.id
                return (
                  <button
                    aria-pressed={isActive}
                    className={`skills-filter-btn mono ${isActive ? 'active' : ''}`}
                    key={category.id}
                    onClick={() => dispatch(setActiveCategory(category.id))}
                    type="button"
                  >
                    <span>{category.label}</span>
                    <span className="filter-count">{categoryCounts[category.id]}</span>
                  </button>
                )
              })}
            </div>

            <div className="skills-search-row">
              <div className="skills-search-box">
                <FiSearch className="search-icon" aria-hidden="true" />
                <input
                  aria-label={t('skills.searchAria')}
                  className="skills-search-input mono"
                  onChange={(event) => dispatch(setSearchQuery(event.target.value))}
                  placeholder={t('skills.searchPlaceholder')}
                  type="search"
                  value={searchQuery}
                />
                {searchQuery && (
                  <button
                    aria-label={t('skills.clearSearchAria')}
                    className="skills-search-clear"
                    onClick={() => dispatch(setSearchQuery(''))}
                    type="button"
                  >
                    <FiX aria-hidden="true" />
                  </button>
                )}
              </div>

              <span className="skills-result-count mono" aria-live="polite">
                {t('skills.resultCount', { shown: filteredSkills.length, total: aiSkills.length })}
              </span>
            </div>
          </div>

          {filteredSkills.length > 0 ? (
            <motion.div
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              className="skills-grid"
              initial={{ opacity: 0, y: 18 }}
              transition={MOTION_PRESETS.card}
            >
              {filteredSkills.map((skill) => (
                <SkillCard
                  categoryLabel={categoryLabels[skill.category] || skill.category}
                  key={skill.slug}
                  onOpenSkill={onOpenSkill}
                  skill={skill}
                />
              ))}
            </motion.div>
          ) : (
            <div className="skills-empty-state">
              <p className="mono">{t('skills.emptyMessage')}</p>
              <button
                className="skills-reset-btn mono"
                onClick={() => dispatch(resetFilters())}
                type="button"
              >
                {t('skills.resetFilters')}
              </button>
            </div>
          )}
        </MotionConfig>
      </div>
    </section>
  )
}

export default Playground
