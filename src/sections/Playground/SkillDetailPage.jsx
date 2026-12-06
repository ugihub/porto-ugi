import { useEffect, useRef, useState } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import {
  FiArrowLeft,
  FiBookOpen,
  FiCheck,
  FiCode,
  FiCopy,
  FiCpu,
  FiDownload,
  FiExternalLink,
  FiMessageSquare,
  FiStar,
  FiTerminal
} from 'react-icons/fi'
import { useDispatch, useSelector } from 'react-redux'
import { aiSkills, skillCategories } from '../../data/aiSkillsContent.js'
import { localizeSkill, localizeSkillCategories } from '../../features/language/i18nUtils.js'
import { useI18n } from '../../features/language/useI18n.js'
import { setActiveDetailTab, setActiveUsageMode } from '../../features/skills/skillsSlice.js'
import {
  buildInstallSnippet,
  buildSkillFilename,
  buildWebChatStarterPrompt,
  copyTextToClipboard,
  getRelatedSkills,
  getSkillBySlug
} from '../../features/skills/skillsUtils.js'
import SkillCard from './components/SkillCard.jsx'
import { MOTION_PRESETS } from './playgroundTokens.js'
import './Playground.css'

const detailTabs = [
  { id: 'guide', labelKey: 'skills.tabGuide', icon: FiBookOpen },
  { id: 'skill-md', labelKey: 'skills.tabSkillMd', icon: FiCode },
  { id: 'example', labelKey: 'skills.tabExample', icon: FiTerminal }
]

const usageModes = [
  {
    id: 'coding-agent',
    titleKey: 'skills.modeCodingTitle',
    subtitleKey: 'skills.modeCodingSubtitle',
    icon: FiCpu
  },
  {
    id: 'web-chat',
    titleKey: 'skills.modeWebTitle',
    subtitleKey: 'skills.modeWebSubtitle',
    icon: FiMessageSquare
  }
]

const CopySnippetButton = ({ text, label }) => {
  const [status, setStatus] = useState('idle')
  const timerRef = useRef(null)
  const { t } = useI18n()

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current)
  }, [])

  const handleCopy = async () => {
    const result = await copyTextToClipboard(text)
    setStatus(result.ok ? 'copied' : 'error')
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setStatus('idle'), 1800)
  }

  return (
    <button
      className={`detail-copy-inline mono ${status === 'copied' ? 'is-copied' : ''} ${status === 'error' ? 'is-error' : ''}`}
      onClick={handleCopy}
      type="button"
    >
      {status === 'copied' ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
      <span>
        {status === 'copied'
          ? t('skills.copied')
          : status === 'error'
            ? t('skills.failedShort')
            : (label || t('skills.copy'))}
      </span>
    </button>
  )
}

const UsageStepsGrid = ({ steps, stepLabel, copyLabel }) => (
  <div className="usage-steps-grid">
    {steps.map((item) => (
      <div className="usage-step-card" key={item.step}>
        <div className="usage-step-head">
          <span className="usage-step-num mono">{stepLabel} {String(item.step).padStart(2, '0')}</span>
          {item.code && <CopySnippetButton label={copyLabel} text={item.code} />}
        </div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        {item.code && (
          <pre className="detail-code-block mono">
            <code>{item.code}</code>
          </pre>
        )}
      </div>
    ))}
  </div>
)

const SkillDetailPage = ({ slug, onBack, onSelectSkill }) => {
  const dispatch = useDispatch()
  const activeDetailTab = useSelector((state) => state.skills.activeDetailTab)
  const activeUsageMode = useSelector((state) => state.skills.activeUsageMode)
  const { locale, t } = useI18n()
  const tabListRef = useRef(null)
  const [heroCopyStatus, setHeroCopyStatus] = useState('idle')
  const heroTimerRef = useRef(null)

  useEffect(() => () => {
    if (heroTimerRef.current) clearTimeout(heroTimerRef.current)
  }, [])

  const localizedCategories = localizeSkillCategories(skillCategories, locale)
  const categoryLabels = Object.fromEntries(localizedCategories.map((cat) => [cat.id, cat.label]))
  const rawSkill = getSkillBySlug(aiSkills, slug)
  const skill = localizeSkill(rawSkill, locale)

  if (!skill) {
    return (
      <section className="skill-detail-page section">
        <div className="container">
          <div className="skill-not-found">
            <span className="section-tag">{t('skills.notFoundTag')}</span>
            <h1 className="skill-detail-title">{t('skills.notFoundTitle')}</h1>
            <p className="skill-detail-tagline">
              {t('skills.notFoundBefore')}
              <code className="mono">{slug}</code>
              {t('skills.notFoundAfter')}
            </p>
            <button className="skill-back-btn mono" onClick={onBack} type="button">
              <FiArrowLeft aria-hidden="true" />
              <span>{t('skills.backToSkills')}</span>
            </button>
          </div>
        </div>
      </section>
    )
  }

  const relatedSkills = getRelatedSkills(aiSkills, rawSkill, 3).map((item) => localizeSkill(item, locale))
  const installSnippet = buildInstallSnippet(skill)
  const downloadFilename = buildSkillFilename(skill)
  const webChatStarterPrompt = buildWebChatStarterPrompt(skill, locale)

  const handleCopySkillMarkdown = async () => {
    const result = await copyTextToClipboard(skill.skillMarkdown)
    setHeroCopyStatus(result.ok ? 'copied' : 'error')
    if (heroTimerRef.current) clearTimeout(heroTimerRef.current)
    heroTimerRef.current = setTimeout(() => setHeroCopyStatus('idle'), 1800)
  }

  const handleDownloadMarkdown = () => {
    const blob = new Blob([skill.skillMarkdown], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = downloadFilename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  const handleTabKeyDown = (event, currentIndex) => {
    let nextIndex = null
    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % detailTabs.length
    else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + detailTabs.length) % detailTabs.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = detailTabs.length - 1

    if (nextIndex !== null) {
      event.preventDefault()
      const targetTab = detailTabs[nextIndex]
      dispatch(setActiveDetailTab(targetTab.id))
      const buttons = tabListRef.current?.querySelectorAll('[role="tab"]')
      buttons?.[nextIndex]?.focus()
    }
  }

  return (
    <section className="skill-detail-page section">
      <div className="playground-ambient-glow" aria-hidden="true" />
      <div className="container">
        <MotionConfig reducedMotion="user">
          <div className="skill-detail-topbar">
            <button className="skill-back-btn mono" onClick={onBack} type="button">
              <FiArrowLeft aria-hidden="true" />
              <span>{t('skills.backToSkills')}</span>
            </button>
          </div>

          <motion.header
            animate={{ opacity: 1, y: 0 }}
            className={`skill-detail-header ${skill.demoMedia?.src ? 'has-demo' : ''}`}
            initial={{ opacity: 0, y: 16 }}
            transition={MOTION_PRESETS.card}
          >
            <div className="skill-detail-main">
              <div className="skill-card-top">
                <span className="skill-category-badge mono">
                  {categoryLabels[skill.category] || skill.category}
                </span>
                {skill.featured && (
                  <span className="skill-featured-badge mono">
                    <FiStar aria-hidden="true" />
                    <span>{t('skills.featuredBadge')}</span>
                  </span>
                )}
                <span className="skill-version-badge mono">v{skill.version}</span>
              </div>

              <h1 className="skill-detail-title">{skill.title}</h1>
              <p className="skill-detail-tagline">{skill.tagline}</p>

              <div className="skill-meta-grid">
                <div className="skill-meta-card">
                  <span className="meta-label mono">{t('skills.metaInstallPath')}</span>
                  <code className="meta-value mono">{skill.installPath}</code>
                </div>
                <div className="skill-meta-card">
                  <span className="meta-label mono">{t('skills.metaTrigger')}</span>
                  <code className="meta-value mono">{skill.trigger}</code>
                </div>
                <div className="skill-meta-card">
                  <span className="meta-label mono">{t('skills.metaCompatible')}</span>
                  <div className="skill-agent-chips">
                    {skill.compatibleWith.map((agent) => (
                      <span className="skill-agent-chip mono" key={agent}>{agent}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="skill-detail-actions">
                <button
                  className={`skill-primary-btn mono ${heroCopyStatus === 'copied' ? 'is-copied' : ''}`}
                  onClick={handleCopySkillMarkdown}
                  type="button"
                >
                  {heroCopyStatus === 'copied' ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
                  <span>
                    {heroCopyStatus === 'copied'
                      ? t('skills.copiedSkillMd')
                      : heroCopyStatus === 'error'
                        ? t('skills.copyFailed')
                        : t('skills.copySkillMd')}
                  </span>
                </button>

                <button
                  className="skill-secondary-btn mono"
                  onClick={handleDownloadMarkdown}
                  type="button"
                >
                  <FiDownload aria-hidden="true" />
                  <span>{t('skills.downloadFile', { filename: downloadFilename })}</span>
                </button>

                <CopySnippetButton label={t('skills.copyInstallSnippet')} text={installSnippet} />

                {skill.references?.map((ref) => (
                  <a
                    className="skill-ref-link mono"
                    href={ref.url}
                    key={ref.url}
                    rel="noreferrer noopener"
                    target="_blank"
                  >
                    <span>{ref.label}</span>
                    <FiExternalLink aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {skill.demoMedia?.src && (
              <aside aria-label={t('skills.demoShowcaseHeading')} className="skill-detail-media">
                <div className="skill-demo-media-head">
                  <span className="skill-demo-badge mono">
                    {skill.demoMedia.badge || t('skills.demoPreviewLabel')}
                  </span>
                  <span className="skill-demo-heading mono">
                    {t('skills.demoShowcaseHeading')}
                  </span>
                </div>

                <div className="skill-demo-frame">
                  <img
                    alt={skill.demoMedia.alt}
                    className={`skill-demo-img ${skill.demoMedia.pixelated ? 'is-pixelated' : ''}`}
                    decoding="async"
                    loading="eager"
                    src={skill.demoMedia.src}
                  />
                </div>

                {skill.demoMedia.caption && (
                  <p className="skill-demo-caption">{skill.demoMedia.caption}</p>
                )}

                {skill.demoMedia.specs?.length > 0 && (
                  <div className="skill-demo-specs">
                    {skill.demoMedia.specs.map((spec) => (
                      <div className="skill-demo-spec-item mono" key={spec.label}>
                        <span className="demo-spec-label">{spec.label}</span>
                        <span className="demo-spec-value">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                )}
              </aside>
            )}
          </motion.header>

          <div
            aria-label="Skill documentation sections"
            className="detail-tablist"
            ref={tabListRef}
            role="tablist"
          >
            {detailTabs.map((tab, index) => {
              const Icon = tab.icon
              const isActive = activeDetailTab === tab.id
              return (
                <button
                  aria-controls={`detail-panel-${tab.id}`}
                  aria-selected={isActive}
                  className={`detail-tab-btn mono ${isActive ? 'active' : ''}`}
                  id={`detail-tab-${tab.id}`}
                  key={tab.id}
                  onClick={() => dispatch(setActiveDetailTab(tab.id))}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  role="tab"
                  tabIndex={isActive ? 0 : -1}
                  type="button"
                >
                  <Icon aria-hidden="true" />
                  <span>{t(tab.labelKey)}</span>
                </button>
              )
            })}
          </div>

          <div
            aria-labelledby={`detail-tab-${activeDetailTab}`}
            className="detail-tabpanel"
            id={`detail-panel-${activeDetailTab}`}
            role="tabpanel"
          >
            {activeDetailTab === 'guide' && (
              <div className="detail-guide-stack">
                <div className="usage-mode-switcher" role="group" aria-label={t('skills.modeGroupAria')}>
                  {usageModes.map((mode) => {
                    const ModeIcon = mode.icon
                    const isSelected = activeUsageMode === mode.id
                    return (
                      <button
                        aria-pressed={isSelected}
                        className={`usage-mode-btn ${isSelected ? 'active' : ''}`}
                        key={mode.id}
                        onClick={() => dispatch(setActiveUsageMode(mode.id))}
                        type="button"
                      >
                        <div className="usage-mode-title mono">
                          <ModeIcon aria-hidden="true" />
                          <span>{t(mode.titleKey)}</span>
                        </div>
                        <span className="usage-mode-subtitle">{t(mode.subtitleKey)}</span>
                      </button>
                    )
                  })}
                </div>

                {activeUsageMode === 'coding-agent' ? (
                  <>
                    <section className="detail-block">
                      <h2 className="detail-section-heading">{t('skills.prereqHeading')}</h2>
                      <div className="prereq-grid">
                        {skill.prerequisites.map((group) => {
                          const joinedCommands = group.commands.join('\n')
                          return (
                            <div className="prereq-card" key={group.title}>
                              <div className="prereq-card-header">
                                <h3>{group.title}</h3>
                                <CopySnippetButton label={t('skills.copyCommands')} text={joinedCommands} />
                              </div>
                              <pre className="detail-code-block mono">
                                <code>{joinedCommands}</code>
                              </pre>
                              {group.note && <p className="prereq-note">{group.note}</p>}
                            </div>
                          )
                        })}
                      </div>
                    </section>

                    <section className="detail-block">
                      <h2 className="detail-section-heading">{t('skills.usageCodingHeading')}</h2>
                      <UsageStepsGrid
                        copyLabel={t('skills.copy')}
                        stepLabel={t('skills.stepLabel')}
                        steps={skill.usageSteps}
                      />
                    </section>
                  </>
                ) : (
                  <>
                    <section className="detail-block">
                      <div className="gemini-pro-callout">
                        <div className="prereq-card-header">
                          <h2 className="detail-section-heading">{t('skills.geminiProHeading')}</h2>
                          <button
                            className="detail-copy-inline mono"
                            onClick={handleDownloadMarkdown}
                            type="button"
                          >
                            <FiDownload aria-hidden="true" />
                            <span>{t('skills.downloadFile', { filename: downloadFilename })}</span>
                          </button>
                        </div>
                        <p className="gemini-pro-note">{skill.webChatGuide.geminiProNote}</p>
                        <div className="skill-agent-chips" aria-label="Supported web AI platforms">
                          {skill.webChatGuide.platforms.map((platform) => (
                            <span className="skill-agent-chip mono" key={platform}>
                              {platform}
                            </span>
                          ))}
                        </div>
                      </div>
                    </section>

                    <section className="detail-block">
                      <h2 className="detail-section-heading">{t('skills.usageWebHeading')}</h2>
                      <UsageStepsGrid
                        copyLabel={t('skills.copy')}
                        stepLabel={t('skills.stepLabel')}
                        steps={skill.webChatGuide.steps}
                      />
                    </section>

                    <section className="detail-block">
                      <div className="example-prompt-card">
                        <div className="prereq-card-header">
                          <h3>{t('skills.starterPromptHeading')}</h3>
                          <CopySnippetButton label={t('skills.copyStarterPrompt')} text={webChatStarterPrompt} />
                        </div>
                        <pre className="detail-code-block detail-markdown-pre mono">
                          <code>{webChatStarterPrompt}</code>
                        </pre>
                      </div>
                    </section>
                  </>
                )}

                <section className="detail-block">
                  <h2 className="detail-section-heading">{t('skills.workflowSpecsHeading')}</h2>
                  <div className="specs-grid">
                    {skill.workflowSpecs.map((spec) => (
                      <div className="spec-card" key={spec.title}>
                        <h3>{spec.title}</h3>
                        <ul>
                          {spec.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {activeDetailTab === 'skill-md' && (
              <div className="detail-block">
                <div className="markdown-viewer-head">
                  <span className="mono">{skill.installPath}</span>
                  <div className="markdown-viewer-actions">
                    <CopySnippetButton label={t('skills.copySkillMd')} text={skill.skillMarkdown} />
                    <button
                      className="detail-copy-inline mono"
                      onClick={handleDownloadMarkdown}
                      type="button"
                    >
                      <FiDownload aria-hidden="true" />
                      <span>{t('skills.downloadMdShort')}</span>
                    </button>
                  </div>
                </div>
                <pre className="detail-code-block detail-markdown-pre mono">
                  <code>{skill.skillMarkdown}</code>
                </pre>
              </div>
            )}

            {activeDetailTab === 'example' && (
              <div className="detail-block">
                <div className="example-prompt-card">
                  <div className="prereq-card-header">
                    <h2>{t('skills.exampleHeading')}</h2>
                    <CopySnippetButton label={t('skills.copyPrompt')} text={skill.examplePrompt} />
                  </div>
                  <pre className="detail-code-block mono">
                    <code>{skill.examplePrompt}</code>
                  </pre>
                </div>
              </div>
            )}
          </div>

          {relatedSkills.length > 0 && (
            <section className="related-skills-section">
              <h2 className="detail-section-heading">{t('skills.relatedHeading')}</h2>
              <div className="skills-grid">
                {relatedSkills.map((item) => (
                  <SkillCard
                    categoryLabel={categoryLabels[item.category] || item.category}
                    key={item.slug}
                    onOpenSkill={onSelectSkill}
                    skill={item}
                  />
                ))}
              </div>
            </section>
          )}
        </MotionConfig>
      </div>
    </section>
  )
}

export default SkillDetailPage
