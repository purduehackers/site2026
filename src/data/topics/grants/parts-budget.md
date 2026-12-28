---
question: 'How do I budget for several copies of my hardware project at Purdue?'
title: 'Budget for a small batch of hardware | Purdue Hackers'
description: 'Build a parts budget for three copies of a Purdue project. Count the pieces in each device, round up to whole packs and add shared materials once.'
heading:
  - 'Price a'
  - 'small batch'
lead: 'Making three copies of your project? Multiply the parts inside each one by three. Then work out how many whole packs and shared supplies the batch needs.'
action:
  label: 'Explore Purdue Hackers µgrants'
  href: 'https://grants.purduehackers.com/'
photo: '../../../assets/topics/art/grants/parts-budget.webp'
alt: 'Three four-button tally counters at different stages of assembly, a spool of yellow filament and a bag of eight extra buttons.'
jump: 'Price three handheld counters'
section: 'Three copies'
summary: 'Three friends want to count traffic on State Street. Let’s give each one a counter with buttons for bikes, cars, buses and pedestrians. Here’s a sample Purdue Hackers µgrant budget before shipping and tax.'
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

One display and one board cost $20 together. Three sets come to $60. In a spreadsheet, put the number of counters in B2. Enter `=B2*20` in the next cell to get the cost of the displays and boards.

### Round up after you multiply

The buttons come ten to a bag. Four per counter times three counters makes twelve buttons. Enter `=ROUNDUP(B2*4/10,0)` to get the number of bags. Two bags cover the batch with eight buttons left over.

### Count the spool once

Suppose the slicer estimates 45 grams of filament per [printed case](/hardware/3d-printed-enclosures/). All three take 135 grams, so a single 500-gram spool covers the batch. Want a fourth counter? You’ve got enough buttons and filament. Another display and board bring the new total to $113.
