import { site } from '../data/site'
import { treatments } from '../data/treatments'

const concept = 'LUMIDENT is a fictional practice, created as a portfolio concept.'
const pages = {
  '/': ['LUMIDENT, Premium Dental Studio', `${site.tagline} Explore treatments, meet the dentists and request a consultation. ${concept}`],
  '/treatments': ['Treatments', `Seven areas of care, explained plainly: what each involves, who it may suit and when to wait. ${concept}`],
  '/our-dentists': ['Our Dentists', `Meet the four people behind the LUMIDENT studio. All profiles are fictional demonstrations.`],
  '/smile-gallery': ['Smile Gallery', `Illustrative portraits, plus an honest guide to reading before-and-after photographs. No patient results are shown.`],
  '/patient-experience': ['Patient Experience', `What happens at a first consultation, how options are explained, and how we approach comfort and follow-up. ${concept}`],
  '/about': ['About', `A dental studio planned around daylight, time and plain speaking. ${concept}`],
  '/contact': ['Contact', `Opening hours, location and ways to reach the studio. All contact details are demonstration only.`],
  '/book': ['Request a Consultation', `Choose a treatment, a day and a time. This is a demonstration form and nothing is sent.`],
  '/credits': ['Image Credits', `Photographers whose work appears on the LUMIDENT concept site.`],
}

export const routes = [...Object.keys(pages), ...treatments.map((t) => `/treatments/${t.slug}`)]

export function metaFor(path) {
  const clean = path.replace(/\/+$/, '') || '/'
  const t = treatments.find((x) => clean === `/treatments/${x.slug}`)
  const hit = t ? [t.name, `${t.line} What it involves, who may benefit, the process and common questions. ${concept}`] : pages[clean]
  if (!hit) return { title: 'Page not found, LUMIDENT', description: concept, path: null }
  return { title: clean === '/' ? hit[0] : `${hit[0]}, LUMIDENT`, description: hit[1], path: clean }
}
