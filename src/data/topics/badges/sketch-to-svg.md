---
question: 'How do I turn a hand-drawn sketch into an SVG for a Purdue Hackers badge?'
title: 'Trace a sketch for a Hack Night badge | Purdue Hackers'
description: 'Bring a notebook doodle into Adobe Illustrator, trace the ink, clean up stray marks and export vector art for a Purdue Hackers badge.'
heading:
  - 'Sketch'
  - 'to SVG'
lead: 'You can start a Hack Night badge in the margins of your notebook. Photograph your drawing and use Image Trace in Adobe Illustrator to turn the ink into editable shapes.'
action:
  label: 'See the example badge SVG'
  href: '/hack-night/badge-design/#artwork'
photo: '../../../assets/topics/art/badges/sketch-to-svg.webp'
alt: 'A grinning frog sketched in a spiral notebook appears as a yellow vector drawing with editable points on a laptop screen.'
jump: 'How to keep the little details'
section: 'Keep the ink'
summary: 'Pick one detail you’d hate to lose. On this frog it’s the crooked grin. Keep an eye on it as you adjust the trace.'
inset:
  label: 'Try a quick test'
  text: 'Watch the frog’s eye and a speck on the page. If they disappear together, lower Noise until the eye comes back. Delete the speck by hand after you expand the trace.'
next:
  - label: 'Build a single outline in Figma'
    href: '/badges/single-cut-path/'
  - label: 'Adapt your artwork for a stamp'
    href: '/badges/stamp-negative-space/'
---

### Give the ink a clean background

Lay the page flat in even light. Crop the photo close to the drawing so the spiral binding and the rest of your notes stay out of the trace. Place the photo in Illustrator and select it.

### Trace the dark parts

Open [Image Trace](https://helpx.adobe.com/illustrator/desktop/manage-objects/traces-mockups-symbols/image-trace-panel-options.html) from the Window menu. Choose **Black and White** mode and turn on **Preview**. Raise **Threshold** until the faint lines appear. If the gaps between the frog’s toes fill in, back it off. Under **Advanced**, raise **Noise** a little to drop small specks.

### Lift the drawing off the page

Choose **Fills**, set **Ignore Color** to white and select **Expand**. You now have editable paths. Ungroup them to delete stray marks.

In a copy of the [example badge](/hack-night/badge-design/), replace the black artwork with the frog. Keep the red outline. Export the badge as an SVG and check the grin in the [Purdue Hackers badge viewer](https://badges.purduehackers.com/viewer).
