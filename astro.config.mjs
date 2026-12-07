// @ts-check
import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import mdx from '@astrojs/mdx'
import expressiveCode from 'astro-expressive-code'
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
    expressiveCode({
      themes: ['github-light', 'github-dark'],
      themeCssSelector: theme => `[data-theme='${theme.type}']`,
      useDarkModeMediaQuery: false,
      defaultProps: { frame: 'code' },
      styleOverrides: {
        borderRadius: '6px',
        borderWidth: '0px',
        codeBackground: ({ theme }) => (theme.type === 'dark' ? '#161b22' : '#f6f8fa'),
        frames: { frameBoxShadowCssValue: 'none' },
      },
    }),
    mdx(),
    pagefind(),
    ...(isProductionSite ? [sitemap({ filter: page => !excludedFromSitemap(page) })] : []),
  ],
  markdown: {
    processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex, rehypeKatexErrors] }),
  },
  image: {
    // Sources are already compressed WebP; 75 keeps re-encoded files at about their original size
    service: { entrypoint: 'astro/assets/services/sharp', config: { webp: { quality: 75 } } },
    // Images get a srcset up to twice their display width, so phones download smaller versions
    layout: 'constrained',
  },
  vite: { plugins: [tailwindcss()] },
})
