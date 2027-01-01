---
question: 'How do I fix an SVG that cuts off the tips of my logo on my portfolio?'
title: 'Fix a clipped SVG with viewBox | Purdue Hackers'
description: 'Find the outer points of an SVG star, calculate the four numbers in its viewBox and give every tip two units of space on your portfolio.'
heading:
  - 'Fix a'
  - 'clipped SVG'
lead: 'Open the SVG on its own. If the same tips are missing there, check whether the drawing extends past its viewBox. You can move the box and resize it without redrawing the star.'
action:
  label: 'See the corrected viewBox'
  href: '#example'
photo: '../../../assets/topics/art/design/svg-viewbox.webp'
alt: 'A yellow star extends beyond a dashed crop, with arrows pointing toward the larger viewBox.'
jump: 'Find all four edges'
section: 'Count it out'
summary: 'Try this on a star you drew for your portfolio at Hack Night. Its original viewBox runs from 0 to 24 in both directions. The top point of the star sits four units above it.'
inset:
  label: 'A two-unit border'
  text: 'The star runs from −2 to 26 across and −4 to 24 down. Change viewBox="0 0 24 24" to viewBox="-4 -6 32 32" to leave two units around every edge.'
next:
  - label: 'Draw a mark for your site'
    href: '/design/logo-grid/'
  - label: 'Find what spills off a mobile page'
    href: '/web/mobile-layout/'
---

### Read the points in pairs

Open a copy of the SVG in a text editor. Start with a filled polygon with no stroke or transforms. In its [points](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/points), each pair gives you X first and Y second. Find the smallest and largest of each. A tip at `12,-4` tells us the box needs to start higher.

### Do the subtraction

The first two [viewBox numbers](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/viewBox) locate the upper left corner. Subtract two from each minimum. The last two numbers give the width and height. Our star spans 28 units each way, so adding two on both sides gives us 32.

### Check all five tips

Edit just the outer `viewBox` and save. Reopen the file. All five tips should fit. If the star looks whole there but loses a tip on your portfolio, check whether the image sits inside a cropped frame on the page.
