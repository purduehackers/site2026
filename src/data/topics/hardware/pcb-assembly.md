---
question: 'How do I prepare a BOM and a pick and place file to order an assembled PCB at Purdue?'
title: 'Order an assembled PCB with a BOM and CPL | Purdue Hackers'
description: 'Match your bill of materials to your placement file, catch a missing part and check the rotation of every chip in a JLCPCB assembly order.'
heading:
  - 'Order an'
  - 'assembled PCB'
lead: 'To have JLCPCB put parts on your board, send two lists along with your board files. The bill of materials says what to install. The placement list says where each part goes.'
action:
  label: 'See both file formats'
  href: 'https://jlcpcb.com/help/article/advice-for-bom-and-cpl-files-preparation'
photo: '../../../assets/topics/art/hardware/pcb-assembly.webp'
alt: 'A pick-and-place nozzle lowers resistor R3 onto one of two circuit boards.'
jump: 'How the two lists match up'
section: 'Find R3'
summary: 'R3 is the name of one resistor on your board. You’ll see that name in the bill of materials (BOM), in the component placement list (CPL) and on your layout. It ties the three together.'
inset:
  label: 'One part, three places'
  text: 'R1, R2 and R3 are identical. They can share a row in the BOM. The CPL needs three separate rows because each resistor sits in a different spot.'
next:
  - label: 'Export board layers and drill files'
    href: '/hardware/pcb-gerbers/'
  - label: 'Check footprints against the BOM'
    href: '/hardware/pcb-footprints/'
---

### Pick what goes on the board

Want to install a big connector yourself at the [Purdue Hackers electronics bench](/hardware/soldering/)? Leave it off both lists. Export the BOM and CPL from the same revision as the Gerbers you’re sending.

### Check the match

For each BOM entry, compare the manufacturer’s part number and package with the part selected on the order page. Find each label in the [placement file](https://jlcpcb.com/help/article/pick-place-file-for-pcb-assembly). Check capitalization, coordinates in millimeters, board side and rotation.

### Look for pin one

Look up the pin 1 marking in the chip’s datasheet. Compare its position with the mark on your board. JLCPCB’s [placement preview](https://jlcpcb.com/help/article/how-to-check-and-confirm-parts-placement-before-assembly) can show a rotated chip. For a chance to check the production file before assembly, look for the paid Confirm Parts Placement option at checkout.
