export const filterSkills = (skills, { category = 'all', query = '' } = {}) => {
  const normalizedQuery = query.trim().toLowerCase()

  return skills.filter((skill) => {
    if (category && category !== 'all' && skill.category !== category) {
      return false
    }

    if (!normalizedQuery) return true

    const haystack = [
      skill.title,
      skill.tagline,
      skill.slug,
      ...(skill.tags || []),
      ...(skill.compatibleWith || [])
    ]
      .join(' ')
      .toLowerCase()

    return haystack.includes(normalizedQuery)
  })
}

export const getSkillBySlug = (skills, slug) => {
  if (!slug) return null
  return skills.find((skill) => skill.slug === slug) || null
}

export const getRelatedSkills = (skills, currentSkill, limit = 3) => {
  if (!currentSkill) return skills.slice(0, limit)

  const others = skills.filter((skill) => skill.slug !== currentSkill.slug)
  const sameCategory = others.filter((skill) => skill.category === currentSkill.category)
  const remaining = others.filter((skill) => skill.category !== currentSkill.category)

  return [...sameCategory, ...remaining].slice(0, limit)
}

export const buildSkillFilename = (skill) => `${skill.slug}-SKILL.md`

export const buildInstallSnippet = (skill) => {
  const dir = skill.installPath.replace(/\/[^/]+$/, '')
  return `mkdir -p ${dir}\n# Save ${buildSkillFilename(skill)} -> ${skill.installPath}\n# Trigger: ${skill.trigger}`
}

export const buildWebChatStarterPrompt = (skill, locale = 'en') => {
  const isIndonesian = locale === 'id'
  return [
    isIndonesian
      ? `Ikuti aturan dan alur kerja dari skill "${skill.title}" di bawah ini secara ketat:`
      : `Strictly follow the rules and workflow of the "${skill.title}" skill below:`,
    '',
    skill.skillMarkdown,
    '',
    '---',
    isIndonesian ? 'Tugas yang harus dijalankan sekarang:' : 'Task to execute now:',
    skill.examplePrompt
  ].join('\n')
}

export const copyTextToClipboard = async (text) => {
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return { ok: true }
    }
  } catch {
    // Fall back to textarea selection copy below.
  }

  if (typeof document === 'undefined') {
    return { ok: false }
  }

  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.top = '-9999px'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()

  let copied = false
  try {
    copied = document.execCommand('copy')
  } catch {
    copied = false
  } finally {
    document.body.removeChild(textarea)
  }

  return { ok: Boolean(copied) }
}
