---
question: 'Why does my portfolio website scroll sideways on my phone?'
title: 'Fix sideways scrolling on your mobile site | Purdue Hackers'
description: 'Use Chrome DevTools to find the photo or long link pushing your portfolio off a phone screen. Try a CSS fix and check it on a real phone.'
heading:
  - 'Make it fit'
  - 'on mobile'
lead: 'If your whole page slides sideways on a phone, shrink it in Chrome until you see what sticks out. Try a CSS change on that element and watch the page snap back.'
action:
  label: 'Open the DevTools guide'
  href: 'https://developer.chrome.com/docs/devtools/device-mode'
photo: '../../../assets/topics/art/web/mobile-layout.webp'
alt: 'A 400-pixel flower photo extends beyond a phone’s 320-pixel content column.'
jump: 'Find the extra width'
section: 'Do the math'
summary: 'Your photo has to fit inside the column that holds it. Add up the space you’ve left on either side before you decide how wide the picture can be.'
inset:
  label: 'A narrow screen'
  text: 'A 360 px screen with 20 px of padding on each side leaves 320 px for your photo. A fixed 400 px photo is 80 px wider than that column.'
next:
  - label: 'Resize a touchscreen layout in Figma'
    href: '/tools/door-display/'
  - label: 'Shrink oversized portfolio photos'
    href: '/web/portfolio-images/'
---

### Catch the first bad width

Right-click your page in Chrome and choose Inspect. Click the phone and tablet icon, pick Responsive and drag the edge inward. When the page starts scrolling sideways, use the element picker to highlight the picture or text crossing the edge.

### Try a change in Styles

For a wide photo, set `max-width` to `100%` and `height` to `auto` in the [Styles pane](https://developer.chrome.com/docs/devtools/css/). If a long web address is pushing the column open, try setting [overflow-wrap](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow-wrap) to `anywhere` on the paragraph.

### Save the fix and try it again

Copy the change that worked into your stylesheet in VS Code. Reload and drag past the width where it broke. Bring your site to [Hack Night](/hack-night/first-visit/) at Purdue and compare the page on two different phones. Rotate each one and try scrolling down to the last project.
