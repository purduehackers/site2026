---
question: 'How do I make photos load faster on my student portfolio?'
title: 'Shrink portfolio photos and keep the detail | Purdue Hackers'
description: 'Find the biggest photo on your portfolio in Chrome, resize a copy in Squoosh and check how much data a visitor downloads after the change.'
heading:
  - 'Smaller'
  - 'photos'
lead: 'Open your portfolio in Chrome and find the biggest image your browser downloads. Resize a copy for the space it fills, then check the detail you care about most.'
action:
  label: 'Try a photo in Squoosh'
  href: 'https://squoosh.app/'
photo: '../../../assets/topics/art/web/portfolio-images.webp'
alt: 'A magnifying glass enlarges the U3 marking in a photograph of a circuit board.'
jump: 'Measure the download twice'
section: 'Keep a copy'
summary: 'Say you took a close-up of a circuit board at the Purdue Hackers makerspace. Keep the original for anyone who wants to read every label. Give the project grid a smaller copy.'
inset:
  label: 'Try this size'
  text: 'If your thumbnail spans 480 CSS pixels, try a copy 960 pixels wide. On a 2× display, that gives you two image pixels for every CSS pixel across the photo.'
next:
  - label: 'Fix sideways scrolling on phones'
    href: '/web/mobile-layout/'
  - label: 'Caption your project photos'
    href: '/publishing/photo-captions/'
---

### Find the biggest file

In Chrome, right-click the page and choose Inspect. Open [Network](https://developer.chrome.com/docs/devtools/network/reference), check Disable cache, click Img and reload. Scroll through the grid to load the photos. Sort by Size and click the largest file to see its preview. Write down its size.

### Watch the lettering

Drop the original into Squoosh. Turn on Resize and enter a smaller width with the proportions locked. Try WebP if your site accepts it. Slide the divider across the tiny lettering on the board as you adjust quality. Can you still tell a 3 from an 8?

### Check what visitors get

Download the smaller copy, replace the thumbnail and publish the change. Repeat the Network check at the same window width. Compare the two download sizes and open the project to make sure the full photo is still there.
