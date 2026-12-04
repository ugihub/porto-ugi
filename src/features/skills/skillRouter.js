const SKILL_PATH_REGEX = /^\/skills\/([a-z0-9-]+)\/?$/i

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
