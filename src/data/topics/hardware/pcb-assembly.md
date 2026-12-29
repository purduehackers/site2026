---
question: 'How do I prepare a BOM and pick-and-place file for JLCPCB?'
title: 'Order an assembled PCB with a BOM and CPL | Purdue Hackers'
description: 'Match your bill of materials to your placement file, catch a missing part and check the rotation of every chip in a JLCPCB assembly order.'
heading:
  - 'Order an'
  - 'assembled PCB'
lead: 'Give JLCPCB the same part labels in both files. The bill of materials (BOM) says what to install and the component placement list (CPL) says where.'
action:
  label: 'Check JLCPCB’s file requirements'
  href: 'https://jlcpcb.com/help/article/advice-for-bom-and-cpl-files-preparation'
photo: '../../../assets/topics/art/hardware/pcb-assembly.webp'
alt: 'A pick-and-place nozzle lowers resistor R3 onto one of two circuit boards.'
jump: 'How the two lists match up'
section: 'Find R3'
summary: 'Find the resistor marked R3 in your layout. Look for R3 in both files, including the capital R. If one file says r3, JLCPCB won’t match the two entries.'
inset:
  label: 'One part, three places'
  text: 'R1, R2 and R3 are identical. They can share a row in the BOM. The CPL needs three separate rows because each resistor sits in a different spot.'
next:
  - label: 'Export board layers and drill files'
    href: '/hardware/pcb-gerbers/'
  - label: 'Check footprints against real parts'
    href: '/hardware/pcb-footprints/'
---

### Pick what goes on the board

Export both lists from the same revision as your Gerbers. If you plan to solder a connector yourself at the [Purdue Hackers electronics bench](/hardware/soldering/), leave it off both lists.

### Find the missing resistor

In the BOM, match the manufacturer’s part number and package to the part you picked on the order page. In the [placement file](https://jlcpcb.com/help/article/pick-place-file-for-pcb-assembly), check **Mid X** and **Mid Y** in millimeters, the board side and the rotation in degrees.

If the BOM lists R1, R2 and R3 but the CPL stops at R2, check whether you excluded R3 from the placement export. Regenerate the file and look for all three rows.

### Look for pin 1

Find the mark for pin 1 in each chip’s datasheet. Compare it with your board and JLCPCB’s [placement preview](https://jlcpcb.com/help/article/how-to-check-and-confirm-parts-placement-before-assembly). JLCPCB generates that preview automatically from your uploads. To review the actual production file before assembly, choose **Yes** for the paid **Confirm Parts Placement** option when you order.
