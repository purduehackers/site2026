---
question: 'Why does Next skip a site on the Purdue Hackers Webring?'
title: 'Why the Purdue Hackers Webring skips a site'
description: 'Follow a Next click through the Purdue Hackers Webring, trace a skipped site and check what happens when the last site points back to the first.'
heading:
  - 'Around'
  - 'the Webring'
lead: 'When a site fails its latest check, the Purdue Hackers Webring skips it in both directions. Next takes you to the first available site ahead of you.'
action:
  label: 'Explore the Webring'
  href: 'https://ring.purduehackers.com/'
photo: '../../../assets/topics/art/tools/webring-routing.webp'
alt: 'A yellow arrow skips the crossed-out site B and links A to C. The loop continues through D and back to A.'
jump: 'Follow a click around the ring'
section: 'Four sites'
summary: 'Draw a circle with four sites in clockwise order. Call them A, B, C and D. Cross out B to mark it unavailable. Start at A and follow Next with your finger.'
inset:
  label: 'One lap'
  text: 'From A, Next skips B and lands on C. Two more clicks take you to D and back to A. From A, Previous goes straight to D.'
next:
  - label: 'Fix a Webring 400 error'
    href: '/publishing/webring-error/'
  - label: 'Connect your site to the Webring'
    href: '/publishing/join-webring/'
---

### Follow the Next link

A’s Next link points to `ring.purduehackers.com/next`. Our [Webring](https://ring.purduehackers.com/) looks up A in the member list and reads the last check for each site in order. It can send you straight to C without making you wait for B to load.

### Put B back in the ring

A site can load just fine and still fail a check if it’s missing a required Webring link. Once B passes again, erase the cross. Try Previous from C. You’re back at B without anyone editing A or C.

### Give the loop a stopping point

Cross out every site except A. In [our Rust code](https://github.com/purduehackers/webring/blob/master/src/webring.rs), `next_page` stops after three other sites in a ring of four. If all three fail, the server returns 503 Service Unavailable. The limit keeps the loop from sending you right back to A.
