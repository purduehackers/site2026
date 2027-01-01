---
question: 'How many spare PCBs should I budget for if I need ten working boards?'
title: 'How many spare PCBs should you order? | Purdue Hackers'
description: 'Use the fraction of boards that passed your first test to estimate how many spares to include in a Purdue Hackers µgrant budget.'
heading:
  - 'How many'
  - 'spares?'
lead: 'Divide the number of working boards you need by the fraction that passed their first test in your last batch. Round up to a whole board, then price the extras.'
action:
  label: 'See the spare board math'
  href: '#example'
photo: '../../../assets/topics/art/grants/spare-parts.webp'
alt: 'A recessed tray holds ten populated circuit boards beside two empty board outlines marked in yellow.'
jump: 'Why two extra boards?'
section: 'Ten buzzers'
summary: 'You’re making quiz buzzers for ten players. To pass, each buzzer has to register exactly ten presses in ten taps. Nine of the ten boards in your trial run passed without a fix.'
inset:
  label: 'Sample batch'
  text: '9 out of 10 gives you a 90% yield. Divide 10 by 0.90 to get 11.11… and round up to 12. At $4 per assembled board, the two spares add $8.'
next:
  - label: 'Budget for the whole batch'
    href: '/grants/parts-budget/'
  - label: 'Check your PCB footprints'
    href: '/hardware/pcb-footprints/'
---

### Why stop at twelve?

At that yield, eleven boards would give you an average of 9.9 working buzzers. Twelve gets you to 10.8. You could still come up short on quiz night, especially with just one small batch to go on.

### Look at the one that failed

If swapping a button fixed it, price a few loose buttons instead. If the holes for a button are in the wrong place on your drawing, every copy will have that problem. Check the layout first.

### Tell us what you counted

For a [Purdue Hackers µgrant](https://grants.purduehackers.com/), put the test result next to the $48 line for twelve assembled boards. You can still make just ten cases if you can move a working board into any of them.
