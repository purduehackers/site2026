---
question: 'Why does Next skip a site on the Purdue Hackers Webring?'
title: 'Why the Purdue Hackers Webring skips a site'
description: 'Follow a Next click through the Purdue Hackers Webring, trace a skipped site and check what happens when the last site points back to the first.'
heading:
  - 'Around'
  - 'the Webring'
lead: 'Next takes you to the first site ahead of you that’s passing our Webring checks. When your neighbor’s site fails a check, the server looks further around the ring.'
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

### Who picks the destination?

A member’s Next link points to the [Purdue Hackers Webring](https://ring.purduehackers.com/). Our server uses the site you came from to find your place in the ring. It walks forward until it finds an available neighbor, then sends your browser there.

### What if B comes back?

Erase the cross over B. Now start at C and go backwards. Once B passes its checks, Previous takes you to B again. Neither A nor C has to edit a link.

### Give the loop a stopping point

Cross out every site except A. Our [Rust code](https://github.com/purduehackers/webring/blob/master/src/webring.rs) checks at most three other sites in this example. It returns an error if all three fail. If you’re building a ring of your own, try that case before adding more sites.
