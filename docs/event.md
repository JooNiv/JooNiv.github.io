This document is an outline for adding an event to the FiQCI website. The document covers the most common
formatting/syntax topics and explains technical aspects to know when adding an event. Also use old events as a reference.

## Contents

- [Contents](#contents)
- [Filename](#filename)
- [Metadata](#metadata)
- [How events are shown](#how-events-are-shown)


## Filename

Have the filename of the event begin with the date of the event in yyyy-mm-dd. The file should then be
"yyyy-mm-dd-Event-name.mdx". The file should be placed in `/src/content/events/`

## Metadata

An event file contains only metadata, wrapped with the "---" separator; there is no text after it.
Each field has comments explaining it and listing possible values if applicable.

```markdown
---
title: 'Title of the Event' #Event name
date: yyyy-mm-dd #date of the event (first day) as yyyy-mm-dd
published: true #leave as is
link: https://the-event.fi/info/signup #link to event page
when: "25-26 November 2026" #the days of the event, with the year, as shown on the event card
summary: "Two-day introductory course on quantum computers." #short description shown on the event card
tags: #keywords related to the event, e.g Q20, Quantum, etc
  - tag_1
  - tag_2
  - etc
filters: #choose appropriate filters from the commented options. If multiple separate with a comma
  Pricing: Free of charge # Free of charge, or empty if paid
  Skill level: Beginner # Beginner, Advanced
  Type: Online # Online, Hybrid, Onsite
  Theme: Course/Workshop # Course/Workshop, HPC+QC+AI, Programming, Webinar/Lecture
---
```

`title`, `date`, `link`, `when` and `summary` are required; the build fails with an error naming the file if one is missing.
The event card shows the first 90 characters of `summary`.
Write the year in `when`. If `when` has no year, the card adds the year of `date`, which is wrong if `date` is not in the
same year as the event.
The `type: Event` and `header` fields found in older events are not used and can be left out.

## How events are shown

- The `date` decides whether the event is listed under "Upcoming events" or "Past events" on the events page. Events
  dated after today are upcoming; an event moves to past events on its date.
- The newest events are shown on the front page.
- Events do not have a page of their own: `/events/{filename without .mdx}.html` redirects to the event's `link`,
  and event cards and search results link there directly.
- New events show up in site search after running `npm run build`.
