---
question: 'How do I budget for several copies of a hardware project?'
title: 'Budget for a small batch of hardware | Purdue Hackers'
description: 'Build a parts budget for three copies of a Purdue project. Count the pieces in each device, round up to whole packs and add shared materials once.'
heading:
  - 'Price a'
  - 'small batch'
lead: 'Count the parts for the whole batch before you round up to full packs. Three counters need 12 buttons, so two bags of ten will do.'
action:
  label: 'See the $93 budget'
  href: '#example'
photo: '../../../assets/topics/art/grants/parts-budget.webp'
alt: 'Three four-button tally counters at different stages of assembly, a spool of yellow filament and a bag of eight extra buttons.'
jump: 'Price three handheld counters'
section: 'Three copies'
summary: 'To count traffic on State Street, give each of three friends a counter with buttons for bikes, cars, buses and pedestrians. Here’s a sample µgrant budget before shipping and tax.'
inset:
  label: 'Three counters'
  text: '3 displays at $11 each, 3 boards at $9 each, 2 bags of buttons at $8 each and 1 spool of filament at $17. That’s $33 + $27 + $16 + $17 = $93.'
next:
  - label: 'Compare prices for the whole batch'
    href: '/grants/compare-suppliers/'
  - label: 'Explain what the parts make possible'
    href: '/grants/project-pitch/'
---

### Count what goes in each case

One display and one board cost $20 together. In a spreadsheet, put the number of counters in B2. Enter `3` there and `=B2*20` in C2. You should see $60.

### Round up after you multiply

The buttons come ten to a bag. Four per counter times three counters makes twelve buttons. Enter `=ROUNDUP(B2*4/10,0)` in D2 to get the number of bags. Two bags cover the batch with eight buttons left over.

### Count the spool once

At 45 grams per [printed case](/hardware/3d-printed-enclosures/), three cases take 135 grams. A single 500-gram spool covers the batch. Enter `=C2+D2*8+17` in E2 to get $93. Change B2 to 4. You still have enough buttons and filament, so the total goes up by just $20 to $113.
