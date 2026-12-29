---
question: 'How do I check a PCB layout for missing connections in Altium Designer?'
title: 'Review a PCB layout in Altium Designer | Purdue Hackers'
description: 'Run a batch design rule check in Altium Designer, trace a reported gap back to the board and test whether a cable will fit before ordering.'
heading:
  - 'Review your'
  - 'PCB layout'
lead: 'Run a batch design rule check in Altium Designer with Un-Routed Net enabled. The live checker skips this rule, so you can miss a gap even if you see no errors as you draw.'
action:
  label: 'See Altium’s rule checker'
  href: 'https://www.altium.com/documentation/altium-designer/tutorial/verifying-board-design'
photo: '../../../assets/topics/art/hardware/pcb-layout-review.webp'
alt: 'A USB cable lines up with a board socket beside a gap in a yellow trace.'
jump: 'What to check before you order'
section: 'The report'
summary: 'In the PCB editor, open Tools → Design Rule Check. Under Rules To Check, find Un-Routed Net and check the box in the Batch column.'
inset:
  label: 'Try this on a copy'
  text: 'On a copy of your board, delete one segment from the middle of a trace with no other path between its ends. The report should flag that net. Reconnect it and check that the warning clears.'
next:
  - label: 'Plan readable labels for the board'
    href: '/hardware/pcb-silkscreen/'
  - label: 'Prepare the parts and placement lists'
    href: '/hardware/pcb-assembly/'
---

### Check the board maker’s limits

Look up your board maker’s minimum trace width and spacing. Compare those numbers with the width and clearance rules in your project. Make sure the rules apply to the traces you’re checking.

### Find both ends of a gap

In **Report Options**, enable **Create Report File**. Click [Run Design Rule Check](https://www.altium.com/documentation/altium-designer/tutorial/verifying-board-design). Follow the violation link in the report or double-click the entry in **Messages** to jump to the board.

Zoom in at both ends of the connection. A trace can stop just shy of a pad and look connected from across the board. Finish the route and run the check again.

### Try the plug

Bring a full-size print of the layout and a USB cable to [Hack Night](/hack-night/first-visit/). Ask a friend to line up the plug with the socket. Mark how far the plastic around the plug extends on either side. Check for a tall part in that space before you order.
