const ensureMetaTag = (attrName, attrValue, content) => {
  if (typeof document === 'undefined' || !content) return
  let element = document.head.querySelector(`meta[${attrName}="${attrValue}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attrName, attrValue)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

const ensureCanonicalLink = (href) => {
  if (typeof document === 'undefined' || !href) return
  let link = document.head.querySelector('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}

const ensureJsonLdScript = (jsonLd) => {
  if (typeof document === 'undefined' || !jsonLd) return
  let script = document.head.querySelector('#seo-jsonld')
  if (!script) {
    script = document.createElement('script')
    script.id = 'seo-jsonld'
    script.type = 'application/ld+json'
    document.head.appendChild(script)
  }
  script.textContent = JSON.stringify(jsonLd)
}

export const applySeoToDocument = (meta) => {
  if (typeof document === 'undefined' || !meta) return

  if (meta.title) {
    document.title = meta.title
  }

  ensureMetaTag('name', 'description', meta.description)
  ensureCanonicalLink(meta.canonical)

  ensureMetaTag('property', 'og:type', meta.ogType || 'website')
  ensureMetaTag('property', 'og:title', meta.title)
  ensureMetaTag('property', 'og:description', meta.description)
  ensureMetaTag('property', 'og:url', meta.canonical)

  ensureMetaTag('name', 'twitter:title', meta.title)
  ensureMetaTag('name', 'twitter:description', meta.description)

  ensureJsonLdScript(meta.jsonLd)
}
