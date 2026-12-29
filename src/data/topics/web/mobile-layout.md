---
question: 'Why does my portfolio website scroll sideways on my phone?'
title: 'Fix sideways scrolling on your mobile site | Purdue Hackers'
description: 'Use Chrome DevTools to find the photo or long link pushing your portfolio off a phone screen. Try a CSS fix and check it on a real phone.'
heading:
  - 'Make it fit'
  - 'on mobile'
lead: 'One wide photo or unbroken link can push your whole page past the edge of a phone. Narrow the page in Chrome DevTools and look for the first thing that sticks out.'
action:
  label: 'Open the Device Mode guide'
  href: 'https://developer.chrome.com/docs/devtools/device-mode'
photo: '../../../assets/topics/art/web/mobile-layout.webp'
alt: 'A 400-pixel flower photo extends beyond a phone’s 320-pixel content column.'
jump: 'Find the extra width'
section: 'Do the math'
summary: 'Measure the column the photo sits in. Even a photo the width of your phone can be too wide once you add padding.'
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

Right-click your page in Chrome and choose **Inspect**. Click the phone and tablet icon and set **Dimensions** to **Responsive**. Drag the edge inward until you can scroll sideways. Write down the width and use the element picker to select what’s sticking out.

### Try a change in Styles

For a wide photo, add `max-width: 100%` and `height: auto` in the [Styles tab](https://developer.chrome.com/docs/devtools/css/). In our example, the photo should shrink to 320 px and keep its proportions. For a long URL, try [`overflow-wrap: anywhere`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow-wrap) on the paragraph.

### Save the fix

Copy the change into your stylesheet before you reload. Try the width you wrote down, then go a little narrower. Publish the fix. At [Hack Night](/hack-night/first-visit/), ask someone at your table to try the page on their phone too. You should both be able to read the last project without scrolling sideways.
