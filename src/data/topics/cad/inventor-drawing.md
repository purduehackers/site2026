---
question: 'How do I make a dimensioned drawing of an Inventor part for a teammate at Purdue?'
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
summary: 'You’re making a camera mount to film a project at Purdue Hackers. Your teammate has the tripod and you have the CAD model. Give them enough information to mark both screw centers on a piece of paper.'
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

In a new drawing, open Place Views and choose Base. Select the plate model. Use the ViewCube to face the broad side toward you. Click a side arrow to add a projected view that shows the thin edge.

### Locate the holes

On the Annotate tab, choose [Dimension](https://help.autodesk.com/cloudhelp/2025/ENU/Inventor-Help/files/GUID-113808DE-52F9-45D6-883C-44B916DA5A2D.htm). Click an edge and drag its dimension outside the plate. Repeat for the height and thickness. Select an edge and a circle center to show each offset. Use Hole and Thread on the circular edges to call out the hole sizes.

### Hand the sheet across the table

Ask a [teammate](/projects/teammates/) to mark both centers with a ruler. In our example, they should land 48 mm apart. If your teammate has to guess which edge to start from, move that dimension closer to the hole it describes.
