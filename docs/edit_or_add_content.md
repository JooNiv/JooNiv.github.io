# Contents

- [Contents](#contents)
- [Editing and adding content](#editing-and-adding-content)
  - [New announcement](#new-announcement)
  - [New alert](#new-alert)
  - [New Quantum Computer](#new-quantum-computer)
  - [New tool](#new-tool)
  - [New access card](#new-access-card)
  - [Images](#images)
  - [New page](#new-page)
  - [New / edited text content](#new--edited-text-content)
- [Structure](#structure)
  - [Home](#home)
  - [Access](#access)
  - [About](#about)
  - [Status](#status)
  - [Cookies](#cookies)
  - [Accessibility](#accessibility)
  - [Others](#others)

# Editing and adding content

Most of the static (constant) content of the site is read from `src/data/constants.yml`.
Therefore to edit the content of the website one edits the constants.yml file.
This file describes the basic structure of the constants.yml file and explains how to make changes to the content on the site.

Lists that have images are in their own files in `src/data/`: the access cards on the front page (`access-cards.yml`),
the resources on the access page (`access-resources.yml`) and the blog authors (`authors.yml`).
These files are checked when the site is built: a missing field stops the build with an error naming the entry and the field, and a wrong image path with an error naming the image.

With `npm run dev` running, changes to these files show up in the browser after a reload.
Blog posts and events are separate MDX files, see [Adding a blog](blog_post.md) and [Adding an event](event.md).


## New announcement

In constants edit:
```yml
"/":
  hero:
    announcement: #the orange announcement box on the front page
      text: Access to VTT Q50 for accepted projects now open! #Announcement text
      link:
        title: How to access Q50, instructions #Link display text
        href: "#" #Link address
```

## New alert

The status page and the access page show alerts from the `alerts` list of their section in constants.
Alerts are grouped by `type` into separate "Alerts" (`error`), "Warnings" (`warning`) and "Information" (`info`) sections,
shown in that order. A section without alerts is hidden, and nothing is shown if the list is empty. An alert without a
`type` is shown as information.

```yml
"/status/":
  alerts:
    - text: Aalto Q20 is currently down for maintenance. #Alert text
      type: warning #error, warning or info
    - text: For estimating the runtime of a quantum job try out the FiQCI QPU resource estimator.
      type: info
      link: "https://fiqci.fi/resource-estimator" #Optional, makes the alert a link
    - text: Check out the new "Tools" section for FiQCI tools and example notebooks.
      type: info
      link: "#tools" #Links can also point to a section on the same page
```

The same format is used under `"/access/"`. To show alerts on another page, add an `alerts` list to that page's section
and render it with the `Alerts` component (`src/components/Alerts.jsx`), e.g. in an `.astro` page:

```astro
---
import { Alerts } from '../../components/Alerts.jsx'
import { constants } from '../../lib/constants.js'
---
<Alerts alerts={constants['/my-page/'].alerts} />
```

## New Quantum Computer

Add the quantum computer to the lists at:
```yml
"/status/":
  quantum-computers:
    - name: Aalto Q20
      qubits: 20
      basis: "PRX, CZ"
      topology: "Square grid"
      pulse: "True"
      device_id: "Q20" #id of the device in the FiQCI status backend
    ...
```

and add it to `src/data/access-resources.yml`:

```yml
- id: aalto-q20 #used in the resource's link, /access/#aalto-q20
  category: quantum #quantum, supercomputer or emulation
  name: Aalto Q20
  desc: |-
    Aalto Q20 is an IQM superconducting quantum computer with 20 qubits in a square grid topology. It is operated by Aalto University.
  image: ../assets/images/aalto-qc/aalto-q20.webp #path relative to this file
  links:
    - link: "/resource-call"
      teaser: "Apply for access to Aalto Q20"
    - link: "https://docs.csc.fi/computing/quantum-computing/running-quantum-jobs/"
      teaser: "How to access Aalto Q20, instructions"
      icon: mdiArrowRight
...
```

The same file has the supercomputer and emulation resources (`category: supercomputer` and `category: emulation`).
Resources are shown in the order of the file.

On the access page the resources are listed in a sidebar grouped as quantum computers, supercomputers and emulation, and
selecting one shows its details. Each resource gets its own link from its `id`, e.g. `/access/#vtt-q50`, while
`/access/#quantum`, `/access/#super` and `/access/#emulation` open the first resource of a group. To move a resource to
the collapsed "Retired" group, add:

```yml
  retired: true
```

## New tool

Tools are listed in the "Tools" section of the status page:
```yml
"/status/":
  tools:
    - name: QCut
      description: Quantum circuit-knitting package. Cut large circuits into smaller subcircuits that fit on current devices and reconstruct the result.
      href: https://fiqci.fi/QCut
    ...
```

## New access card

The cards under "Get Access" on the front page are in `src/data/access-cards.yml`, in the order they are shown:

```yml
- id: quantum #unique name for the card
  title: Quantum computers
  href: /access/#quantum
  teaser: ../assets/images/vtt-images/VTT_lab-2.webp #path relative to this file
  description: |-
    The Finnish quantum-computing infrastructure (FiQCI) provides access to quantum computers
    through the LUMI supercomputer environment. ...
  links:
    - title: Quantum computer resources
      href: /access/#quantum
...
```

## Images

Images are stored in `src/assets/images/`. They are resized and optimised when the site is built, so the address of an
image on the site is generated and not its path in the repository. Images are referred to:

- in blog posts and in the files in `src/data/`, with a path relative to the file, e.g. `../assets/images/aalto-qc/aalto-q20.webp` from `src/data/`.
- in components and pages, by importing the image, e.g. `import logo from '../assets/images/FiQCI-logo.webp'`.

Some images are used by the site itself:

- `FiQCI-logo.webp` is the logo in the navigation bar and `FiQCI-logo-preview.webp` the default preview image when a page is shared on social media.
- `FiQCI-banner-1920.webp` is the background of the front page and `FiQCI-banner.webp` the banner at the top of the other pages.
- The footer logos are in `src/assets/footer-icons/` and `src/assets/images/funders/`, imported in `src/components/Footer.astro`.
- `favicon.webp` is the browser tab icon. To make a new one, upload a PNG at https://favicon.io/favicon-converter/,
  download the result, convert the 16x16 image to WebP and replace `favicon.webp` with it.

Files that need a fixed address, such as PDFs that are linked to, go in `public/` instead and are served from the site root,
e.g. `public/assets/report.pdf` at `/assets/report.pdf`.

## New page

Every file in `src/pages/` becomes a page, named after its path. A page at `/my-page/` is added by creating
`src/pages/my-page/index.astro`. If the page is only static content, the file should look something like:

```astro
---
import PageLayout from '../../layouts/PageLayout.astro'
import { constants } from '../../lib/constants.js'
import { pageByUrl } from '../../lib/pages.js'

const page = pageByUrl('/my-page/')
const data = constants['/my-page/']
---
<PageLayout title={page.title}>
  <div class="my-[24px] text-on-surface">
    <p>{data.desc}</p>
  </div>
</PageLayout>
```

`PageLayout` adds the navigation bar, the banner with the page title, the breadcrumbs and the footer.

If the page needs a React component (assuming it is defined in `src/components/MyComponent.jsx`), import it and add it to the page:

```astro
---
import PageLayout from '../../layouts/PageLayout.astro'
import { MyComponent } from '../../components/MyComponent.jsx'
import { constants } from '../../lib/constants.js'
import { pageByUrl } from '../../lib/pages.js'

const page = pageByUrl('/my-page/')
---
<PageLayout title={page.title}>
  <p class="text-on-surface">a bunch of content here</p>

  <MyComponent client:load {...constants['/my-page/']} />

  <p class="text-on-surface">more content here</p>
</PageLayout>
```

The `client:` directive decides how the component runs in the browser:

- no directive: the component is rendered to plain HTML when the site is built and ships no JavaScript. Use this for components without any interactivity.
- `client:load`: the component is rendered when the site is built and becomes interactive in the browser. Use this by default for interactive components, including ones that fetch data in the browser: fetch inside `useEffect` and render a loading state until the data arrives.
- `client:only="react"`: the component is rendered only in the browser. Avoid it where possible: the page is empty where the component goes until its JavaScript has loaded, and the content then pushes the rest of the page down. Only use it for components that need `window`, `document` or `localStorage` while rendering and can't move that code into `useEffect`.

With `client:load` the first render in the browser must produce the same HTML as the build did. Anything that differs between the two, such as comparing dates to the current time, has to be computed in `useEffect` after the first render. See how `Events.jsx` splits upcoming and past events.

Then register the page in `src/lib/pages.js`, which gives it its title (used in the banner, breadcrumbs and browser tab) and lets the navigation bar link to it:

```js
{ path: 'pages/my-page.md', url: '/my-page/', title: 'My Page Title' },
```

To make the page show up in the navigation bar add it to:
```yml
header_nav:
  - title: Home
    page: pages/home.md
  ...
  - title: My Page
    page: pages/my-page.md #the path given in src/lib/pages.js
```

in constants.yml. Additionally add any needed constants to constants.yml under a new section titled `"/my-page/"`.
Pages using `PageLayout` are added to site search automatically, and the texts in that section are what search finds the page by.

## New / edited text content

To add new text sections simply go to the relevant section in `constants.yml` and add a new field. Then refer to this field in the relevant React component in `src/components` or the relevant page in `src/pages` depending on what page is being edited.


# Structure

The file begins with some global constants used e.g. for the footer, cookie banner, and the navigation bar.
If new pages are added to the site they need to be added here to the header_nav section for them to show up in the navigation bar.

```yml
title: FiQCI
author: The FiQCI Consortium
copyright: © 2024 The FiQCI Consortium
...

header_nav:
  - title: Home
    page: pages/home.md
  - title: About FiQCI
    page: pages/about.md
  ...

cookie_consent:
  title: We Use Cookies
  chapters:
  ...
```

After the global constants the contents are split so that each page has its own section denoted by page url:

```yml
"/":
  ...

"/access/":
  ...

"/about/":
  ...

"/status/":
  ...

...
```

Each section contains static text content, link urls, etc. that the page is using.

## Home

```yml
"/":
  hero: #content of the hero component (the initial content visible on the main page)
    tagline: Making the power of quantum computing accessible
    subtitle: FiQCI – Finnish quantum-computing infrastructure
    announcement: #the orange announcement box
      text: Access to the Aalto Q20 Quantum Computer is currently being rolled out! See the CSC Quantum Computing docs for more info.
      link:
        title: CSC Quantum Computing docs
        href: "https://docs.csc.fi/computing/quantum-computing/overview/"
    buttons: #navigation buttons under the announcement
      - title: How to get access
        href: "/access"
      - title: Blogs and Instructions
        href: /publications
      - title: About FiQCI
        href: "#about"

  mission: #Links for the FiQCI mission section. Note that the mission text on the main page is the same as on the about page and hence comes from /about/ section of this file
    links:
      about:
        title: Read more about FiQCI
        href: /about
      access:
        title: How to get access
        href: /access
```

The cards under "Get Access" come from `src/data/access-cards.yml`, see [New access card](#new-access-card).
The "Blogs and Instructions" and "Events" cards on the front page show the newest publications and events automatically.

## Access

```yml
"/access/":
  getting_started: #text and link at the top of the page
    text: |-
      For getting started see the
    link:
      title: CSC Quantum Computing docs.
      href: https://docs.csc.fi/computing/quantum-computing/overview/

  alerts: #see New alert
    - text: |-
        Access to LUMI-Q VLQ is coming soon!
      type: info
```

The quantum computers, supercomputers and emulation resources listed on the access page come from
`src/data/access-resources.yml`, see [New Quantum Computer](#new-quantum-computer).

## About

```yml
"/about/": #static text for the about page
  desc: |-
    The Finnish Quantum-Computing Infrastructure (FiQCI) was established in 2020, ...

  mission: |- #also shown on the front page
    The mission of FiQCI is to provide state-of-the-art quantum-computing services ...

  maintain: |- #also shown on the front page
    FiQCI is jointly maintained, operated, and developed by VTT, Aalto University, and
    CSC - IT Center for Science.

  advisory-group: #advisory group
    desc: |-
      The Scientific and Technical Advisory Group (STAG) provides input for the operation
      of the infrastructure. The current (2023) members of the STAG are:
    people:
      - name: Dr. Valeria Bartsch
        institution: Fraunhofer Institute for Industrial Mathematics
        country: Germany
      ...

    management:
      people:
        - name: Dr. Mikael Johansson
          institution: CSC
          title: FiQCI director
        ...

    acknowledgement:
      desc: |-
        When publishing the results that utilise the FiQCI infrastructure, users should acknowledge ...
      acknowledge-link-url: /resource-call
      acknowledge-link-text: see here
```

## Status

```yml
"/status/":
  info: Here you can find the status of the Quantum Computers connected to LUMI.
  lumi:
    desc: Additionally you can view upcoming LUMI service breaks
    link:
      title: here
      href: https://www.lumi-supercomputer.eu/lumi-service-status/
  alerts: #see New alert
    - text: Check out the new "Tools" section for FiQCI tools and example notebooks.
      type: info
      link: "#tools"
  tools: #see New tool
    - name: FiQCI-EMS
      ...
  quantum-computers: #devices shown on the status page, see New Quantum Computer
    - name: VTT Q50
      qubits: 53
      basis: "PRX, CZ"
      topology: "Square grid"
      pulse: "True"
      device_id: "Q50"
    ...
```

The live status and calibration data of the devices is fetched in the browser from the FiQCI status backend.

## Cookies

```yml
"/cookies/": #cookie policy of FiQCI
  title: Cookie Policy
  ...
```

The site currently has no cookie policy page, so this section is not shown anywhere.

## Accessibility

```yml
"/accessibility/": # Accessibility statement
  title: Accessibility Statement
  desc: |-
    This is the accessibility statement for FiQCI, accessible from /accessibility/.
    Updated on 19.6.2025

  general:
    - The FiQCI website is designed to be accessible to all users. ...

  status:
    title: Compliance Status
    desc: |-
      Meets all critical accessibility requirements.

  complaint: #info on how to complain
    title: Reporting Accessibility Issues
    desc: |-
      If you notice accessibility problems on the website, ...
    link: #Traficom contact link
      title: Regional State Administrative Agency for Southern Finland
      href: https://www.saavutettavuusvaatimukset.fi/en/user-rights/submit-complaint-web-accessibility-or-request-clarification

    contact: #Traficom contact info
      title: Supervisory Authority Contact Information
      info:
        name: Liikenne- ja viestintävirasto Traficom
        division: Digitaalisen esteettömyyden ja saavutettavuuden valvontayksikkö
        web: www.saavutettavuusvaatimukset.fi
        email: saavutettavuus@traficom.fi
        phone: 029 534 5000
```

## Others

If content is not in the constants.yml file or the other files in `src/data/`, it is either in a relevant component in `src/components` or in a page file in `src/pages`.
