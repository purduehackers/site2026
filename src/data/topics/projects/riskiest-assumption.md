---
question: 'Which part of my project should I test first?'
title: 'Test the riskiest part of a project | Purdue Hackers'
description: 'Find the assumption that could change your whole design. Try a ten-pull experiment on a homemade card dispenser at Purdue Hack Night.'
heading:
  - 'Test the'
  - 'tricky part'
lead: 'Test the part that would make you start over if it failed. For a card dispenser, build just the slot and see if you can pull one card at a time.'
action:
  label: 'Set up the ten-pull test'
  href: '#example'
photo: '../../../assets/topics/art/projects/riskiest-assumption.webp'
alt: 'A yellow index card slides beneath a taped cardboard gate marked with ten tally strokes.'
jump: 'Try ten pulls'
section: 'One card'
summary: 'A machine that hands out drawing prompts at Hack Night needs to deal one card per person. Bring ten index cards and some cardboard.'
inset:
  label: 'Tally sheet'
  text: 'Draw ten boxes. After each pull, write how many cards came out, including zero for a jam. Mark the height of the gap on the tray.'
next:
  - label: 'Record each attempt and its result'
    href: '/projects/build-log/'
  - label: 'Define a test for the final build'
    href: '/projects/definition-of-done/'
---

### Set up a fair test

At [Hack Night](/hack-night/first-visit/), use the same ten cards for every pull. A stack of nine puts less weight on the bottom card. You want to know whether changing the gap helped.

### Make just the opening

Cut a thumb notch in the base of a tray. Tape a cardboard strip across the open end, leaving a gap at the bottom. Load ten cards. Reach through the notch with your thumb, push the bottom card forward and pull it out. Count what came through. Put the cards back so each pull starts with ten.

### Read the tally

If two cards come out together, lower the strip a little. If the cards jam, raise it. Repeat the ten pulls after each change. Once you get ten singles, try dealing the whole stack without refilling it. Check that the last card comes out before you design the [enclosure](/hardware/3d-printed-enclosures/).
