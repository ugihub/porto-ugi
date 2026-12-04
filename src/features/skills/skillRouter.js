const SKILL_PATH_REGEX = /^\/skills\/([a-z0-9-]+)\/?$/i

const SECTION_PATHS = {
  hero: '/',
  about: '/about',
  projects: '/projects',
  playground: '/skills',
  contact: '/contact'
}

const SECTION_PATH_TO_ID = {
  '/about': 'about',
  '/projects': 'projects',
  '/skills': 'playground',
  '/contact': 'contact'
}

export const buildSectionPath = (sectionId) => SECTION_PATHS[sectionId] || '/'

export const parseSectionIdFromPath = (pathname) => {
  if (typeof pathname !== 'string') return null
  const normalized = pathname.replace(/\/+$/, '').toLowerCase() || '/'
  return SECTION_PATH_TO_ID[normalized] || null
}

export const parseSkillSlugFromPath = (pathname) => {
  if (typeof pathname !== 'string') return null
  const match = pathname.match(SKILL_PATH_REGEX)
  return match ? match[1].toLowerCase() : null
}

export const buildSkillPath = (slug) => `/skills/${slug}`

export const shouldHandleClientNavigation = (event) => {
  if (!event) return false
  return (
    !event.defaultPrevented
    && event.button === 0
    && !event.metaKey
    && !event.ctrlKey
    && !event.shiftKey
    && !event.altKey
  )
}
