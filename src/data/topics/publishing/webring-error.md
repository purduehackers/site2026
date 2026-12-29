---
question: 'Why does Next on the Purdue Hackers webring give me a 400 error?'
title: 'Fix a 400 error on the Purdue Hackers webring'
description: 'Read the message under 400 Bad Request, check which site the webring sees and fix the Previous and Next links on your homepage.'
heading:
  - 'Webring'
  - 'error 400'
lead: 'Click Next from your homepage and look under Reason. A 400 can mean your site isn’t listed yet or the Purdue Hackers webring can’t tell which site sent you.'
action:
  label: 'Check the member list'
  href: 'https://ring.purduehackers.com/'
photo: '../../../assets/topics/art/publishing/webring-error.webp'
alt: 'A metal tag stamped 400 hangs from a steel chain with a broken yellow link.'
jump: 'What does the error say?'
section: 'Which site?'
summary: 'The ring needs your starting point to find your neighbor. If you paste the plain Next address into your browser, you’ll get a 400 even if you’re already in the ring.'
inset:
  label: 'A homepage with a path'
  text: 'For a homepage at example.org/art/, the host is example.org. If you need to supply it yourself, the end of your Next link should read /next?host=example.org.'
next:
  - label: 'Check all three webring links'
    href: '/publishing/join-webring/'
  - label: 'See why the ring skips sites'
    href: '/tools/webring-routing/'
---

### The error names your site

If you’re joining for the first time, this is the message you want. Send your homepage URL and display name in [#webring](https://discord.com/channels/772576325897945119/1319140464812753009). Already on the [member list](https://ring.purduehackers.com/)? Compare the domain in the error with the one we’ve listed. Send us both if they differ.

### The request has no origin

On your homepage, remove `noreferrer` from the `rel` attribute on Previous and Next. Publish and try again. If the ring still can’t see where you came from, add `referrerpolicy="origin"` to both links and retest.

### Supply the host yourself

If the origin is still missing, append `?host=example.org` to both direction links, replacing `example.org` with your domain. Leave the middle link alone. Publish and try both directions. Still stuck? Check your links against [our HTML example](https://github.com/purduehackers/webring#want-to-join) and send us the message under Reason.
