---
question: 'Why does Next on the Purdue Hackers webring give me a 400 error?'
title: 'Fix a 400 error on the Purdue Hackers webring'
description: 'Read the message under 400 Bad Request, check which site the webring sees and fix the Previous and Next links on your homepage.'
heading:
  - 'Webring'
  - 'error 400'
lead: 'Click Next from your published homepage and read the line under 400 Bad Request. It tells you whether the Purdue Hackers webring can identify your site.'
action:
  label: 'Check the member list'
  href: 'https://ring.purduehackers.com/'
photo: '../../../assets/topics/art/publishing/webring-error.webp'
alt: 'A metal tag stamped 400 hangs from a steel chain with a broken yellow link.'
jump: 'What does the error say?'
section: 'Which site?'
summary: 'The ring needs your starting point to find your neighbor. Typing the address for Next directly into your browser skips the part where you follow a link from your site.'
inset:
  label: 'A domain with a path'
  text: 'For a homepage at example.org/art/, the host is example.org. The end of your Next link would read /next?host=example.org.'
next:
  - label: 'Check all three webring links'
    href: '/publishing/join-webring/'
  - label: 'See why the ring skips sites'
    href: '/tools/webring-routing/'
---

### The ring recognizes your address

If the error names an unlisted domain, compare it with the [webring index](https://ring.purduehackers.com/). Check for a small difference like a missing www. If your listing needs an update, send us both addresses in #webring on Discord.

### The ring needs a starting address

If the message says the request has no origin, check Previous and Next on your homepage. Remove `noreferrer` from their `rel` attributes, publish and try again. Still seeing the same message? Set `referrerpolicy` to `origin` on those two links and retest.

### Supply the host yourself

If the starting site is still missing, append `?host=example.org` to both direction links, substituting your domain. Leave the index link alone. Try Previous and Next again. Our [webring instructions](https://github.com/purduehackers/webring#want-to-join) include a link to #webring if you’re stuck.
