import { DEFAULT_LOCALE, normalizeLocale } from './languageSlice.js'
import { translations } from '../../i18n/translations.js'
import {
  credentialTranslations,
  positioningTranslations,
  projectTranslations,
  skillCategoryTranslations,
  skillTranslations,
  toolGroupTranslations
} from '../../i18n/contentTranslations.js'

const getNestedValue = (obj, keyPath) =>
  keyPath.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj)

export const t = (locale, keyPath, params) => {
  const safeLocale = normalizeLocale(locale)
  let value = getNestedValue(translations[safeLocale], keyPath)

  if (value === undefined) {
    value = getNestedValue(translations[DEFAULT_LOCALE], keyPath)
  }

  if (value === undefined) return keyPath
  if (typeof value !== 'string' || !params) return value

  return Object.entries(params).reduce(
    (result, [paramKey, paramValue]) => result.replaceAll(`{${paramKey}}`, String(paramValue)),
    value
  )
}

export const localizePositioning = (positioning, locale) => {
  const safeLocale = normalizeLocale(locale)
  const override = positioningTranslations[safeLocale]
  return override ? { ...positioning, ...override } : positioning
}

export const localizeProject = (project, locale) => {
  const safeLocale = normalizeLocale(locale)
  const override = projectTranslations[safeLocale]?.[project.id]
  return override ? { ...project, ...override } : project
}

export const localizeToolGroup = (group, locale) => {
  const safeLocale = normalizeLocale(locale)
  const override = toolGroupTranslations[safeLocale]?.[group.id]
  if (!override) return group

  const mergedCategories = override.categories && group.categories
    ? group.categories.map((cat) => {
      const catOverride = override.categories.find((c) => c.id === cat.id)
      return catOverride ? { ...cat, ...catOverride } : cat
    })
    : group.categories

  return {
    ...group,
    ...override,
    categories: mergedCategories
  }
}

export const localizeCredential = (credential, locale) => {
  const safeLocale = normalizeLocale(locale)
  const override = credentialTranslations[safeLocale]?.[credential.credentialUrl]
  return override ? { ...credential, ...override } : credential
}

export const localizeSkillCategories = (categories, locale) => {
  const safeLocale = normalizeLocale(locale)
  const labels = skillCategoryTranslations[safeLocale]
  if (!labels) return categories
  return categories.map((category) => ({
    ...category,
    label: labels[category.id] || category.label
  }))
}

const mergeStepTranslations = (baseSteps, overrideSteps) => {
  if (!overrideSteps?.length) return baseSteps
  return baseSteps.map((step, index) => {
    const patch = overrideSteps.find((item) => item.step === step.step) || overrideSteps[index]
    return patch ? { ...step, ...patch } : step
  })
}

const mergePrereqTranslations = (baseGroups, overrideGroups) => {
  if (!overrideGroups?.length) return baseGroups
  return baseGroups.map((group, index) => {
    const patch = overrideGroups[index]
    return patch ? { ...group, ...patch } : group
  })
}

const buildIndonesianWebChatGuide = (skill, localizedTitle) => {
  const localExtra = skill.slug === 'vscode-lyric-dj-studio'
    ? ' Di chat web Gemini Pro (fitur Task), AI akan menyusun kode TypeScript lirik, konfigurasi look knobs, serta checklist lint & render secara bertahap; eksekusi yt-dlp, faster-whisper, FFmpeg, dan Playwright tetap dijalankan di terminal lokal Anda.'
    : ''

  return {
    platforms: ['Gemini (Fitur Task — Akun Pro)', 'ChatGPT Web', 'Claude Web'],
    geminiProNote: `Untuk Gemini di web, gunakan akun Gemini Pro dan aktifkan fitur Task agar instruksi "${localizedTitle}" dieksekusi bertahap dan konsisten seperti agent workflow.${localExtra}`,
    steps: [
      {
        step: 1,
        title: `Salin atau Unduh ${skill.slug}-SKILL.md`,
        description: 'Klik "Salin SKILL.md" atau "Unduh .md" di bagian atas agar seluruh aturan skill siap dilampirkan ke sesi chat web.',
        code: skill.skillMarkdown
      },
      {
        step: 2,
        title: 'Gemini Akun Pro: Aktifkan Fitur Task (atau Project/Instructions di Chat AI lain)',
        description: 'Di Gemini web (akun Pro), buka fitur Task lalu tempel isi SKILL.md atau lampirkan file .md sebagai konteks tugas. Untuk ChatGPT/Claude Web, tempel ke Custom Instructions atau Project Knowledge.',
        code: `Aktifkan fitur Task (Gemini Pro) -> lampirkan ${skill.slug}-SKILL.md -> kunci aturan skill sebelum mengirim prompt.`
      },
      {
        step: 3,
        title: 'Kirim Prompt Tugas & Jalankan Checklist',
        description: 'Salin "Starter Prompt Chat Web" di bawah atau gabungkan SKILL.md dengan prompt spesifik Anda, lalu verifikasi hasil output AI.',
        code: skill.examplePrompt
      }
    ]
  }
}

export const localizeSkill = (skill, locale) => {
  if (!skill) return null
  const safeLocale = normalizeLocale(locale)
  const override = skillTranslations[safeLocale]?.[skill.slug]
  const localizedTitle = override?.title || skill.title

  const baseWebGuide = skill.webChatGuide
  let nextWebGuide = baseWebGuide

  if (safeLocale === 'id') {
    const idFallbackGuide = buildIndonesianWebChatGuide(skill, localizedTitle)
    nextWebGuide = override?.webChatGuide
      ? {
        ...idFallbackGuide,
        ...override.webChatGuide,
        steps: mergeStepTranslations(idFallbackGuide.steps, override.webChatGuide.steps)
      }
      : idFallbackGuide
  } else if (override?.webChatGuide) {
    nextWebGuide = {
      ...baseWebGuide,
      ...override.webChatGuide,
      steps: mergeStepTranslations(baseWebGuide.steps, override.webChatGuide.steps)
    }
  }

  if (!override && safeLocale === 'en') return skill

  return {
    ...skill,
    ...(override || {}),
    // Always keep raw technical SKILL.md invariant across locales.
    skillMarkdown: skill.skillMarkdown,
    demoMedia: skill.demoMedia
      ? { ...skill.demoMedia, ...(override?.demoMedia || {}) }
      : undefined,
    prerequisites: mergePrereqTranslations(skill.prerequisites, override?.prerequisites),
    usageSteps: mergeStepTranslations(skill.usageSteps, override?.usageSteps),
    workflowSpecs: override?.workflowSpecs || skill.workflowSpecs,
    webChatGuide: nextWebGuide
  }
}
