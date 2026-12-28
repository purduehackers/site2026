---
question: 'How do I review my PCB layout in Altium Designer before ordering at Purdue?'
title: 'Review a PCB layout in Altium Designer | Purdue Hackers'
description: 'Run a batch design rule check in Altium Designer, find the gap in a trace and ask a friend at Purdue to check how a cable meets your board.'
heading:
  - 'Review your'
  - 'PCB layout'
lead: 'Run Altium’s batch design rule check to catch unfinished traces. Then give someone at Hack Night the layout and see if they can tell you which way a cable plugs in.'
action:
  label: 'See Altium’s rule checker'
  href: 'https://www.altium.com/documentation/altium-designer/tutorial/verifying-board-design'
photo: '../../../assets/topics/art/hardware/pcb-layout-review.webp'
alt: 'A USB cable lines up with a board socket beside a gap in a yellow trace.'
jump: 'What to check before you order'
section: 'The report'
summary: 'A clean report only covers the rules you turned on. In Altium Designer, open Tools → Design Rule Check. Under Rules To Check, find Un-Routed Net and tick the box in the Batch column.'
inset:
  label: 'Try this on a copy'
  text: 'Delete a short section from the middle of a trace with no other path between its ends. Run the check. Can you find the new gap from the report alone?'
next:
  - label: 'Plan readable labels for the board'
    href: '/hardware/pcb-silkscreen/'
  - label: 'Prepare the parts and placement lists'
    href: '/hardware/pcb-assembly/'
---

### Compare the numbers

Look up the minimum trace width and spacing for your board at the manufacturer you’ve picked. Compare those numbers to the width and clearance rules in your project. Check which parts of your layout each rule covers.

### Find both ends of a gap

Enable Create Report File and [run the batch check](https://www.altium.com/documentation/altium-designer/tutorial/verifying-board-design). Open an unfinished connection in the report. Zoom in where the trace meets each pad. A line can end just shy of the pad and look connected from across the board.

### Follow the cable

Bring the matching plug to [Hack Night](/hack-night/first-visit/). Ask a friend to point out which way it slides into the socket on your layout. Is there a tall part in the way? A board can pass every rule you set and still be impossible to plug in.
