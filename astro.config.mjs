// @ts-check
import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import pagefind from 'astro-pagefind'
import { unified } from '@astrojs/markdown-remark'
import remarkMath from 'remark-math'
import { isProductionSite, siteUrl } from './src/lib/env.js'
import { redirectPaths } from './src/lib/redirects.js'
import rehypeKatex from 'rehype-katex'
import rehypeKatexErrors from './src/lib/rehype-katex-errors.js'

const excludedFromSitemap = page => {
  const path = new URL(page).pathname.replace(/(\.html|\/)$/, '')
  return /^\/events\/.+/.test(path) || path === '/404' || redirectPaths.includes(path)
}

export default defineConfig({
  site: siteUrl,
  trailingSlash: 'ignore',
  build: { format: 'preserve' },
  integrations: [
    react(),
    mdx(),
    pagefind(),
    ...(isProductionSite ? [sitemap({ filter: page => !excludedFromSitemap(page) })] : []),
  ],
  markdown: {
    processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex, rehypeKatexErrors] }),
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
  image: {
    // Sources are already compressed WebP; 75 keeps re-encoded files at about their original size
    service: { entrypoint: 'astro/assets/services/sharp', config: { webp: { quality: 75 } } },
    // Images get a srcset up to twice their display width, so phones download smaller versions
    layout: 'constrained',
  },
  vite: { plugins: [tailwindcss()] },
})
