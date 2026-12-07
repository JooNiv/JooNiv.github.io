## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Project notes

- The site is fully static and deployed to GitHub Pages. There is no server rendering and no adapter, so code that touches `window` or `document` while rendering breaks the build's prerendering.
- Check changes with `npm run build`, which is also what CI runs. The build fails on invalid LaTeX, because math is rendered with KaTeX at build time.
- Use `.astro` components for anything that isn't interactive. For React components, prefer `client:load` over `client:only`: client-only components leave the page empty until their JavaScript loads and then shift the layout. With `client:load`, put anything that depends on the browser or the current time in `useEffect`, so the first render matches the built HTML.
- csc-ui web components (`c-button`, `c-card` and so on) only get their final size once csc-ui's JavaScript has loaded. Avoid them above the fold or in layout-critical places; the site header is plain HTML for this reason.
- Guides for authors are in `docs/`: blog posts, events, and editing or adding content.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
