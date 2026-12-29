---
question: 'How can I review a Purdue Hackers pull request on GitHub?'
title: 'Review a GitHub pull request | Purdue Hackers'
description: 'Practice reviewing a change to the Purdue Hackers clock. Find the screen widths worth testing and leave a useful comment on the exact line.'
heading:
  - 'Review'
  - 'a change'
lead: 'Read what the author wants to fix, then pick one way to check it. For a change to the Purdue Hackers clock, you can start by resizing a browser window.'
action:
  label: 'Read the clock code'
  href: 'https://github.com/purduehackers/lightning-time-demo/blob/main/src/App.svelte'
photo: '../../../assets/topics/art/open-source/review-a-change.webp'
alt: 'A digital caliper displaying 640 px measures a clock with glowing yellow digits.'
jump: 'Where to leave a review comment'
section: 'One pixel'
summary: 'Imagine a pull request to make Lightning Time easier to read on small screens. In App.svelte, the font gets smaller at 640 pixels. The background changes direction below 640. What happens right at the boundary?'
inset:
  label: 'Sample review comment'
  text: 'At 640 pixels the clock uses the small type and the wide layout’s gradient. Should the two change together? I’d check 639, 640 and 641 pixels.'
next:
  - label: 'Check the layout on a phone'
    href: '/web/mobile-layout/'
  - label: 'Decode the Lightning Time display'
    href: '/lightning-time/read-the-clock/'
---

### Find the lines that matter

On a GitHub pull request, open Files changed. For our clock example, search [App.svelte](https://github.com/purduehackers/lightning-time-demo/blob/main/src/App.svelte) for `640`. The CSS rule includes 640 pixels. The comparison using `innerWidth` leaves that exact width out.

### Try both sides of the change

If the author includes a preview, open it in your browser’s responsive view. Set each width in turn and reload. Check whether every digit fits. Compare your observations with the original version at the same widths so you know which behavior the change introduced.

### Leave the author a question

Use the plus beside the relevant line to [leave a comment](https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/commenting-on-a-pull-request). Say which widths you tested or what you noticed while reading. Click Comment to post one note. For several notes, choose Start a review and post them together with Submit review.
