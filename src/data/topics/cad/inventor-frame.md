---
question: 'How do I make a picture frame with preset opening sizes and a fixed border in Autodesk Inventor?'
title: 'Set picture frame sizes in Inventor | Purdue Hackers'
description: 'Give a square photo frame two opening sizes in Autodesk Inventor. Use a multi-value parameter and one offset to keep all four borders equal.'
heading:
  - 'One frame'
  - 'two sizes'
lead: 'Make the opening width a multi-value parameter in Inventor. Use it for the width and height of a square photo window, then offset the outline by the width of the border.'
action:
  label: 'Compare the frame sizes'
  href: '#example'
photo: '../../../assets/topics/art/cad/inventor-frame.webp'
alt: 'Arrows mark the width and height of a picture frame opening and the thickness of the border around a mountain print.'
jump: 'Build a menu of opening sizes'
section: 'Square crops'
summary: 'Pick two photos from Hack Night. Crop one tight around a project and leave the whole table in the other. We’ll give the close-up a 50 mm window and the table a 75 mm one.'
inset:
  label: 'Outside dimensions'
  text: 'A 7 mm border adds 14 mm across the frame. The 50 mm opening gives you a 64 × 64 mm frame. Choose 75 mm and the outside should grow to 89 × 89 mm.'
next:
  - label: 'Make a dimensioned Inventor drawing'
    href: '/cad/inventor-drawing/'
  - label: 'Size a frame in Fusion'
    href: '/cad/fusion-parameters/'
---

### Name the two measurements

In a new Inventor part, open **Manage → Parameters**. Use **Add Numeric** twice. Set the units to millimeters for both rows. Name the first `opening` and enter `50 mm` under **Equation**. Name the second `border` and enter `7 mm`.

### Add a second size

Right-click the `opening` row and choose **[Make Multi-Value](https://help.autodesk.com/cloudhelp/2026/ENU/Inventor-Help/files/GUID-595F9D8E-9EEA-4446-91AB-830E5BAE548E.htm)**. Under **Add New Item**, put `50 mm` and `75 mm` on separate lines. Click **Add**, then **OK**. Close Parameters.

### Draw the border once

Start a sketch. Draw a rectangle from the origin and set its width and height to `opening`. Choose **Sketch → Offset** with **Loop Select** and **Constrain Offset** on. Click the rectangle, move outward and click again. Dimension the gap between matching edges with `border`. Finish the sketch. In **Parameters**, pick `75 mm` from the **Equation** menu for `opening`. Click **Done**, then **Update**. All four edges should still be 7 mm wide.
