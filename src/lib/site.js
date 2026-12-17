/** Shared site helpers: publication and event collections, their URLs, date formatting, search text and nav items. */
import { getCollection } from 'astro:content'
import { createMarkdownProcessor } from '@astrojs/markdown-remark'
import { constants } from './constants.js'
import { pages } from './pages.js'
import { cardImage } from './images.js'

const pad = n => String(n).padStart(2, '0')
export const formatDMY = date => `${date.getUTCDate()}.${date.getUTCMonth() + 1}.${date.getUTCFullYear()}`
export const formatISODate = date => `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`
export const eventWhen = ({ when, date }) => /\b\d{4}\b/.test(when) ? when : `${when} ${date.getUTCFullYear()}`

const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }
const decodeEntities = text => text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code) =>
  code[0] !== '#' ? entities[code.toLowerCase()] ?? match
    : String.fromCodePoint(code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10)))
export const stripHtml = html => decodeEntities((html || '').replace(/<[^>]*>/g, '').replace(/\n/g, ''))
const flattenStrings = value =>
  typeof value === 'string' ? [value]
    : Array.isArray(value) ? value.flatMap(flattenStrings)
      : value && typeof value === 'object' ? Object.values(value).flatMap(flattenStrings)
        : []

const byDate = (a, b) => a.data.date - b.data.date || a.id.localeCompare(b.id)
const filtersAsStrings = filters => Object.fromEntries(Object.entries(filters).map(([k, v]) => [k, v ?? '']))

export const publicationUrl = id => `/publications/${id}.html`
export const eventUrl = id => `/events/${id}.html`

export const getPublicationEntries = async () =>
  (await getCollection('publications', ({ data }) => data.published)).sort(byDate)

export const getEventEntries = async () =>
  (await getCollection('events', ({ data }) => data.published)).sort(byDate)

const isVisible = entry => !entry.data.hidden

let markdown
// Renders a short frontmatter string (e.g. a post lead) as inline Markdown
export const renderInline = async text => {
  markdown ??= await createMarkdownProcessor({ syntaxHighlight: false })
  return (await markdown.render(text)).code.trim().replace(/^<p>|<\/p>$/g, '')
}


export const getPublications = async () =>
  Promise.all((await getPublicationEntries()).filter(isVisible).map(async (entry, index) => ({
    key: String(index + 1),
    type: entry.data.filters.Type || 'Post',
    title: entry.data.title,
    url: publicationUrl(entry.id),
    date: formatDMY(entry.data.date),
    teaser: await cardImage(entry.data.header.teaser),
    hidden: JSON.stringify(entry.data.hidden ?? null),
    filters: filtersAsStrings(entry.data.filters),
  })))

export const getEvents = async () =>
  (await getEventEntries()).map((entry, index) => ({
    key: String(index + 1),
    type: 'Event',
    title: entry.data.title,
    url: encodeURI(entry.data.link),
    date: formatISODate(entry.data.date),
    when: eventWhen(entry.data),
    summary: entry.data.summary,
    filters: filtersAsStrings(entry.data.filters),
  }))

export const pageSearch = url => ({
  meta: { type: 'page' },
  text: stripHtml(flattenStrings(constants[url]).join(' ')),
})

export const getNavItems = () =>
  (constants.header_nav || []).map(item => ({
    title: item.title,
    href: item.href,
  }))
