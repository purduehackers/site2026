---
question: 'How can I review a Purdue Hackers pull request on GitHub?'
title: 'Review a GitHub pull request | Purdue Hackers'
description: 'Practice reviewing a change to the Purdue Hackers clock. Find the screen widths worth testing and leave a useful comment on the exact line.'
heading:
  - 'Review'
  - 'a change'
lead: 'Open Files changed on the GitHub pull request and pick one line to check. For our Lightning Time clock, try the screen width where the digits get smaller.'
action:
  label: 'Read the clock code'
  href: 'https://github.com/purduehackers/lightning-time-demo/blob/main/src/App.svelte'
photo: '../../../assets/topics/art/open-source/review-a-change.webp'
alt: 'A digital caliper displaying 640 px measures a clock with glowing yellow digits.'
jump: 'Review the clock at three widths'
section: 'One pixel'
summary: 'Our clock uses 640 pixels as the cutoff for both the size of the digits and the direction of the background gradient. The two rules disagree by one pixel.'
inset:
  label: 'Sample review comment'
  text: 'At 640 pixels the code calls for small digits and the wide layout’s gradient. Should both change at the same width?'
next:
  - label: 'Check the layout on a phone'
    href: '/web/mobile-layout/'
  - label: 'Decode the Lightning Time display'
    href: '/lightning-time/read-the-clock/'
---

### Find the lines that matter

Read what the author wants to fix. For practice, search [App.svelte](https://github.com/purduehackers/lightning-time-demo/blob/main/src/App.svelte) for `640`. The `max-width` rule includes 640 pixels. The `innerWidth < 640` check leaves it out.

### Try both sides of the change

If there’s a preview, open it in Chrome DevTools’ **Responsive** view. Reload at 639, 640 and 641 pixels. With the original rules, expect small digits at 639 and 640 and large ones at 641. Only 639 gets a vertical gradient. Check which of those results the change affects.

### Leave the author a question

In **Files changed**, hover over the line and click the blue icon to [leave a comment](https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/commenting-on-a-pull-request). Say which widths you tried or what you noticed in the code. Click **Comment** for one note. To send several together, choose **Start a review** and finish with **Submit review**.
