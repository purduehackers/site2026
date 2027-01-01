---
question: 'How do I hollow out a box in SOLIDWORKS and leave one side open?'
title: 'Make an open tray with SOLIDWORKS Shell | Purdue Hackers'
description: 'Remove the top face of a solid box with SOLIDWORKS Shell. Keep the outside dimensions fixed and work out how much room your badges have inside.'
heading:
  - 'A tray for'
  - 'your badges'
lead: 'Start with a solid block the size of your tray. In SOLIDWORKS Shell, remove just the top face and leave Shell outward off to keep the outside dimensions.'
action:
  label: 'Check the inside dimensions'
  href: '#example'
photo: '../../../assets/topics/art/cad/solidworks-shell.webp'
alt: 'An open rectangular tray with a diagonal cutaway exposing the same thickness at the floor and both walls.'
jump: 'How much space do the walls take?'
section: 'Stack them'
summary: 'Pile your Hack Night badges flat on your desk. Measure the height of the stack, then find the smallest rectangle that covers it from above. Include the tips of any stars or lightning bolts.'
inset:
  label: 'Room inside'
  text: 'An 80 × 50 × 20 mm block with a 2 mm shell gives you 76 × 46 × 18 mm inside. Center a 74 × 44 × 17 mm stack and you have 1 mm on each side and 1 mm above it.'
next:
  - label: 'Check thin walls in the slicer'
    href: '/3d-printing/thin-walls/'
  - label: 'Fold a paper tray for parts'
    href: '/hardware/paper-tray/'
---

### Draw the outside

Sketch an 80 × 50 mm rectangle on the **Top Plane**. Use **Extruded Boss/Base** to make it 20 mm tall. Leave the corners square so you can check the space all the way to the edges.

### Choose the opening

Click **Insert → Features → Shell**. Set **Thickness** to 2 mm. Under **Faces to remove**, select the top face. With **Shell outward** cleared, turn on **Show preview**. Look for four walls and a floor, then accept.

### Measure from the rim

Open **Tools → Evaluate → Measure** and select opposite inside walls. Check each pair separately. Then select the flat rim and the inside floor. You lose two wall thicknesses across the tray and just one down to the floor. Try a 3 mm shell. The inside now measures 74 × 44 × 17 mm, exactly the size of the stack.
