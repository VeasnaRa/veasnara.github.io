import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import siteConfig from '../site.config'

// Used when cvConfig.languages is not set: a single English CV from content/cv.md
const DEFAULT_LANGUAGES = [{ code: 'en', label: 'English', file: 'cv', pdf: null }]

/**
 * Every configured language whose markdown file actually exists. A PDF is only
 * advertised once the file is really sitting in public/, so a missing PDF hides
 * the download button instead of producing a broken link.
 */
export function getCvVersions() {
  const languages = siteConfig.cvConfig?.languages || DEFAULT_LANGUAGES

  return languages.flatMap(language => {
    const markdownPath = path.join(process.cwd(), 'content', `${language.file}.md`)
    if (!fs.existsSync(markdownPath)) return []

    const { content } = matter(fs.readFileSync(markdownPath, 'utf8'))
    const hasPdf = Boolean(language.pdf) &&
      fs.existsSync(path.join(process.cwd(), 'public', language.pdf))

    if (language.pdf && !hasPdf) {
      console.warn(
        `[cv] public${language.pdf} not found — readers of the "${language.label}" CV will be offered another language's PDF, or none if there is none.`
      )
    }

    return [{
      code: language.code,
      label: language.label,
      pdf: hasPdf ? language.pdf : null,
      content,
    }]
  })
}

/**
 * Extract specific `## Heading` sections from a CV markdown string
 * (e.g. ["Education", "Experience"] for the Home page preview) so the Home
 * preview stays synchronized with content/cv.md without duplication.
 */
export function extractCvSections(markdown, sectionNames = ['Education', 'Experience']) {
  if (!markdown) return ''

  const wanted = new Set(sectionNames.map(name => name.toLowerCase()))
  const lines = markdown.split(/\r?\n/)
  const collected = []
  let capturing = false

  for (const line of lines) {
    const headingMatch = line.match(/^##\s+(.+)$/)
    if (headingMatch) {
      const headingText = headingMatch[1].trim().toLowerCase()
      capturing = wanted.has(headingText)
    }

    if (capturing) {
      collected.push(line)
    }
  }

  return collected.join('\n').trim()
}

const HOME_CV_COPY = {
  en: {
    sections: ['Education', 'Experience'],
    heading: 'Education & Experience',
    openLabel: 'Open Full CV',
    downloadLabel: 'Download PDF',
    contactLabel: 'Direct Contact',
    fullCvTitle: 'View Full CV (EN / FR)',
    fullCvSubtitle: 'Skills, certificates, languages & PDF download',
  },
  fr: {
    sections: ['Formation', 'Expérience'],
    heading: 'Formation & Expérience',
    openLabel: 'Voir le CV complet',
    downloadLabel: 'Télécharger PDF',
    contactLabel: 'Contact direct',
    fullCvTitle: 'Voir le CV complet (EN / FR)',
    fullCvSubtitle: 'Compétences, certificats, langues et PDF',
  },
}

/**
 * Load every configured CV language's preview (Education + Experience /
 * Formation + Expérience) for the Home page language switcher.
 */
export function getHomeCvVersions() {
  const versions = getCvVersions()

  return versions.map(version => {
    const copy = HOME_CV_COPY[version.code] || HOME_CV_COPY.en
    const previewMarkdown = extractCvSections(version.content, copy.sections)

    return {
      code: version.code,
      label: version.label,
      pdf: version.pdf,
      markdown: previewMarkdown || version.content,
      heading: copy.heading,
      openLabel: copy.openLabel,
      downloadLabel: copy.downloadLabel,
      contactLabel: copy.contactLabel,
      fullCvTitle: copy.fullCvTitle,
      fullCvSubtitle: copy.fullCvSubtitle,
    }
  })
}

/**
 * Load the English CV preview (Education + Experience + optional PDF link)
 * for the Home page.
 */
export function getHomeCvPreview() {
  const versions = getHomeCvVersions()
  return versions.find(v => v.code === 'en') || versions[0] || null
}
