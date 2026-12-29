---
question: 'How do I dimension a mounting plate in Autodesk Inventor?'
title: 'Dimension a drawing in Autodesk Inventor | Purdue Hackers'
description: 'Turn a camera plate model into an Inventor drawing. Show thickness, hole size and center locations, then see if a teammate can sketch it from the sheet.'
heading:
  - 'Drawings in'
  - 'Inventor'
lead: 'In an Inventor drawing, place a view looking straight at the holes. Add a side view for thickness, then give each hole a size and a location.'
action:
  label: 'See Inventor drawing views'
  href: 'https://help.autodesk.com/cloudhelp/2025/ENU/Inventor-Help/files/GUID-67CAF102-A3FF-41D3-B842-194A089287FE.htm'
photo: '../../../assets/topics/art/cad/inventor-drawing.webp'
alt: 'A two-hole camera plate aligned with its dimensioned drawing.'
jump: 'What goes on the sheet?'
section: 'Two views'
summary: 'Your teammate has the tripod and you have the CAD model for the camera mount. Give them a drawing they can use to mark both screw centers on paper and check them against the tripod.'
inset:
  label: 'A sample plate'
  text: 'Draw a 72 × 32 mm plate, 4 mm thick. Both holes are 5 mm across and go all the way through. Both centers sit 12 mm from the bottom. Measure 10 mm from the left for one and 58 mm for the other.'
next:
  - label: 'Send the drawing with its parts'
    href: '/cad/inventor-pack-and-go/'
  - label: 'Design mounting holes for fasteners'
    href: '/vs/inserts-or-nuts/'
---

### Lay out the page

In a new drawing, choose **Place Views → Base** and select the plate model. Use the **ViewCube** to face the broad side toward you. Click a side arrow to add a projected view that shows the thin edge, then click **OK**.

### Locate the holes

Use **Annotate → [Dimension](https://help.autodesk.com/cloudhelp/2025/ENU/Inventor-Help/files/GUID-113808DE-52F9-45D6-883C-44B916DA5A2D.htm)** to show the plate’s width and height on the front view and its thickness on the side view.

Select the left edge and a circle center to place the horizontal offset. Measure from the bottom edge to the same center for the vertical offset. Repeat for the second hole. Use **Hole and Thread** on the circular edges to show the diameter and that both holes go through.

### Hand the sheet across the table

Ask a [teammate](/projects/teammates/) to sketch the plate with a ruler using only the dimensions. The centers should be 48 mm apart and level with each other. Check the right hole, too. Its center should be 14 mm from the right edge.
