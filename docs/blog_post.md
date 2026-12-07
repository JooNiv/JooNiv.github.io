This document is an outline for writing a blog post for the FiQCI website. The document covers the most common
formatting and syntax topics and explains technical aspects to know when writing a blog. Also use old blogs as a reference.
E.g. [Circuit-Knitting-Blog.mdx](../src/content/publications/2024-08-27-Circuit-Knitting-Blog.mdx),
[Topology.mdx](../src/content/publications/2024-08-29-Topology.mdx) are good examples since not all old blogs exactly follow the principles
outlined here.

## Contents

- [Contents](#contents)
- [Filename](#filename)
- [Metadata](#metadata)
- [Author](#author)
- [Lead and cover image](#lead-and-cover-image)
- [Headings](#headings)
- [Images](#images)
- [Tables](#tables)
- [Code blocks](#code-blocks)
- [LaTex](#latex)
- [References](#references)
- [MDX syntax](#mdx-syntax)
- [Previewing the post](#previewing-the-post)
- [Other important remarks](#other-important-remarks)

## Filename

Have the filename of the post begin with the publication date in yyyy-mm-dd. The filename should then be
"yyyy-mm-dd-Blog-Title.mdx". The file should be placed in `/src/content/publications/`.

The filename becomes the address of the post: `2024-08-27-Circuit-Knitting-Blog.mdx` is published at
`/publications/2024-08-27-Circuit-Knitting-Blog.html`. Don't rename a post after publishing it, as that changes its address.

Posts are written in [MDX](https://mdxjs.com/), which is Markdown that also allows components. Most Markdown works as usual;
see [MDX syntax](#mdx-syntax) for the differences.

## Metadata

Below is a code block containing example metadata for a blog. This is included at the top of each post
(wrapped with the "---" separator). Each field has comments explaining it and listing possible values if applicable.

```yml
---
title: 'The main title of the post' #Blog title
date: yyyy-mm-dd #the date of publication as yyyy-mm-dd
header: #cover image of the post
  teaser: ../../assets/images/{folder}/{image} #path relative to this file, e.g. ../../assets/images/topology/thumbnail.webp
  alt: "Short description of the image" #required; use "" if the image is purely decorative
lead: "Short introduction to the post" #optional, see Lead and cover image
published: true #set to false to leave the post out of the site entirely
author: author name #name of the author, must match an entry in src/data/authors.yml
tags: #keywords related to the topic of the blog, e.g Q20, Quantum, etc
  - tag_1
  - tag_2
  - etc
filters: #choose appropriate filters from the commented options. If multiple separate with a comma
  Skill level: Beginner # Beginner, Advanced
  Type: Blog # Blog, Instructions, News, Resource Call
  Theme: Technical # Technical, Algorithm, Programming, HPC+QC+AI
---
```

Optional fields:

- `description: ...` a one-sentence summary used for the page description and link previews.
- `hidden: true` keeps the post out of the blog listings, the "Read next" list and search, while it is still reachable by its address.

Do not add a `layout` field: MDX reserves it, and the build fails if it is set. The `collection` field found in older posts is not needed.

If the metadata is invalid, the build fails with an error naming the file and the field. This includes a missing `title`,
a malformed `date`, a missing `header.alt`, an `author` that is not in `authors.yml` and an image path that does not exist.

## Author

The `author` field must match a name in `src/data/authors.yml`, which provides the author's name, bio and avatar shown next to the post.
Add yourself there if you are a new author, and put your picture in `src/assets/images/authors/`:

```yml
Firstname Lastname:
  name        : "Firstname Lastname"
  bio         : "Your title at your organisation"
  avatar      : "../assets/images/authors/Firstname_Lastname.webp" #path relative to authors.yml
```

## Lead and cover image

A post begins with its title, then the `lead` from the metadata in italics, then the cover image (`header.teaser`), and then the text of the post.
The lead is a short introduction to the post; it may contain Markdown such as links. Don't repeat it at the start of the text.

```yml
lead: "Quantum computers are amongst the most sensitive instruments ever built. In this post we ..."
```

The cover image is also shown on the post's cards (front page, blog listing, "Read next"), and a cropped version of it is used as the
preview image when the post is shared on social media.

## Headings

You can add different levels of headers with markdown as:
```markdown
## Header 2
### Header 3
#### Header 4
##### Header 5
###### Header 6 etc
```

To avoid clashing with the main title, use `## Header 2` as the biggest heading in the blog text.

**NOTE**: Do not add a separate header for your main title. It'll be automatically displayed from the title field in metadata.

## Images

Images are stored under `src/assets/images/`, preferably in a folder named after your blog. Images that several posts use,
such as logos, are stored once and shared. Refer to images with a path relative to the post file:
```markdown
![alt text goes here](../../assets/images/{folder}/{image})
```

e.g:
```markdown
![Example on how circuit changes when a wire is cut](../../assets/images/Circuit-Knitting-Blog/circuit-knitting-general-example.webp)
```

Images are resized and optimised automatically when the site is built, so readers on small screens download smaller versions.
A wrong path makes the build fail with an error naming the image.

For more control over the layout, import the image and use Astro's `Image` component. The imports go right after the metadata:
```mdx
import { Image } from 'astro:assets'
import grid from '../../assets/images/topology/grid.webp'

<figure style="display: inline-block; text-align: left; margin: 0; padding: 0;">
  <Image src={grid} alt="Qubit grid" style="width: 70%" />
</figure>
```

`Image` needs an `alt` text. Don't use plain `<img>` tags for images in `src/assets/`: they are not optimised and their paths do not work.
For consistent styles, use markdown syntax when possible. Prefer `.webp` images to keep the pages fast.

## Tables

Markdown:
```markdown
| Title 1     | Title 2   | Title 3      |
|-------------|-----------|--------------|
| wow         | look      | at           |
| this        | amazing   | table        |
```

The column alignment can be set in the separator row: `:---` left, `:---:` centred, `---:` right.

For more control HTML can be used:
```html
<div align="center">
  <table>
    <thead>
      <tr>
        <th>Title 1</th>
        <th>Title 2</th>
        <th>Title 3</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>wow</td>
        <td>look</td>
        <td>at</td>
      </tr>
      <tr>
        <td>this</td>
        <td>amazing</td>
        <td>table</td>
      </tr>
    </tbody>
  </table>
</div>
```

NOTE: Always wrap html tables in a `<div>` element like above (centering is optional), so wide tables can scroll sideways on small screens.

## Code blocks

Code blocks can be added with: `` `code goes here` `` for inline code or for multiline code
````
```language e.g python
Code goes here
```
````

Always give the language (`python`, `bash`, `yaml`, ...) so the code gets syntax highlighting.

Code blocks are rendered with [Expressive Code](https://expressive-code.com/), which adds a copy button to every block. Optional
settings go after the language:

````
```python title="run_circuit.py" {3-4}
from qiskit import QuantumCircuit
qc = QuantumCircuit(2)
qc.h(0)
qc.cx(0, 1)
```
````

- `title="..."` shows a file name tab above the block.
- `{3-4}` highlights lines 3 to 4. Single lines and lists also work, e.g. `{1, 5-6}`.
- `frame="terminal"` draws the block as a terminal window, which suits shell commands.

See the [Expressive Code docs](https://expressive-code.com/key-features/syntax-highlighting/) for more options.

## LaTex

Equations special characters etc can be added with latex. Use `$ latex here $` for inline and for multiline
```latex

$$
latex here
$$

```

Note that the multiline block needs to be separated from the main text with an empty line e.g.
```markdown
some text

$$
latex block
$$

some more text
```

`$$ latex here $$` written inside a sentence is also shown inline.

The equations are rendered with [KaTeX](https://katex.org) when the site is built, so readers' browsers don't need to load
a maths library. KaTeX supports most LaTeX maths, including `\ket`, `\bra` and `\braket`; see the
[list of supported functions](https://katex.org/docs/supported). If an equation can't be rendered, the build fails with an
error naming the file and the problem, e.g. `Undefined control sequence`.

## References

If your blog has references, use the exact formatting as below. This ensures that the formatting will
work once deployed to the website. You can refer to a specific reference using `[[1]](#references)`.
This will show up as [[1]](#references).

```markdown
## References

1. Reference 1
2. Reference 2
3. etc
```

The `## References` heading must be followed directly by the numbered list. The list is shown in a collapsible
"References" section at the end of the post.

## MDX syntax

MDX is stricter than Markdown where HTML and curly braces are concerned. The build fails with the line number if something is not valid.

- HTML tags must be closed: write `<br />`, `<hr />` and `<img ... />`, not `<br>`.
- Comments are written `{/* comment */}`; `<!-- comment -->` does not work.
- Links in angle brackets (`<https://example.com>`) do not work; write `[https://example.com](https://example.com)`.
- `{` and `}` in the text start JavaScript expressions. In normal text write them as `\{` and `\}`; in code blocks and LaTex they work as usual.
- CSS in a `<style>` block must be wrapped as a string:

  ````mdx
  <style>{`
    table { margin-left: auto; margin-right: auto; }
  `}</style>
  ````

- A line beginning with `import` or `export` is read as code, so don't start a paragraph with those words.
- Markdown also works inside HTML elements, e.g. `**bold**` inside a `<figcaption>`.

## Previewing the post

Run `npm run dev` and open `http://localhost:4321/publications/{your filename without .mdx}.html`. The page reloads
automatically as you edit. See the [README](../README.md) for setting up the development environment.

New posts show up in site search only after running `npm run build`, as the search index is built from the built site.

## Other important remarks

Do not add:

```markdown
## Give feedback!

Feedback is greatly appreciated! You can send feedback directly to [fiqci-feedback@postit.csc.fi](mailto:fiqci-feedback@postit.csc.fi).
```

to the end of the blog. It is added automatically.

Resource calls (`Type: Resource Call`) are handled specially: only the newest one is shown in the blog listings, it is
listed first in search results when it matches, and the address `/resource-call` always redirects to it.

For other syntax etc have a look at [Circuit-Knitting-Blog.mdx](../src/content/publications/2024-08-27-Circuit-Knitting-Blog.mdx),
[Topology.mdx](../src/content/publications/2024-08-29-Topology.mdx), and [markdown guide](https://www.markdownguide.org/basic-syntax/)
