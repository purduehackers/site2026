---
question: 'How do I check the gap under a recessed screen bezel with Section Analysis in Fusion?'
title: 'Check display clearance in Fusion | Purdue Hackers'
description: 'Use Section Analysis in Fusion to see how far a screen sits below the front of its case. Measure the smaller gap under the window lip.'
heading:
  - 'Under the'
  - 'bezel'
lead: 'In Fusion, run Section Analysis through the middle of the screen. Look at the ledge around the window. The glass can sit below the front of the case and still hit that ledge.'
action:
  label: 'Check the gap'
  href: '#example'
photo: '../../../assets/topics/art/cad/fusion-section.webp'
alt: 'A cutaway separates the stepped bezel, display and housing, with hatching across the exposed sections.'
jump: 'Where to put the cutting plane'
section: 'Two depths'
summary: 'On a desk clock, the frame around the display is called the bezel. Measure from its front face down to the glass, then from the same face to the underside of the lip that hangs over the glass.'
inset:
  label: 'Room under the lip'
  text: 'The glass sits 1 mm below the front. The lip reaches down 0.8 mm. That leaves 0.2 mm of space. Raising the screen 0.3 mm would put it 0.1 mm into the lip.'
next:
  - label: 'Plan the enclosure around your board'
    href: '/hardware/3d-printed-enclosures/'
  - label: 'Size an opening for a plug'
    href: '/makerspace/connector-cutout/'
---

### Slice across the window

Show the case, bezel and display in their assembled positions. Choose **Inspect → [Section Analysis](https://help.autodesk.com/cloudhelp/ENU/Fusion-Model/files/SLD-SECTION-ANALYSIS.htm)** and select a flat side wall of the case. Drag **Distance** until the plane crosses the middle of the glass. Use **Flip** if the near half blocks your view.

### Look under the edge

Keep **Show Hatch** on and click **OK**. The diagonal lines mark solid material the plane cuts through. Zoom in where the lip overlaps the glass. Choose **Inspect → Measure**. Select the underside of the lip and the top of the glass. The distance between those parallel faces is your gap.

### Check the corners too

In the browser, expand **Analysis**, right-click the section and choose **Edit**. Move the plane through a mounting post. At [Hack Night](https://events.purduehackers.com/events/hack-night), try showing a teammate that cut. Ask them to point to the face that sets the height of the glass.
