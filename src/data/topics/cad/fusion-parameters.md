---
question: 'How can I resize a design with user parameters in Autodesk Fusion at Purdue?'
title: 'Resize a design with Fusion parameters | Purdue Hackers'
description: 'Make a picture frame in Autodesk Fusion that fits different sizes of pixel art. Set the opening width once and keep the same border on every frame.'
heading:
  - 'Fusion'
  - 'parameters'
lead: 'Give the width of the opening a name in Autodesk Fusion. Use it in the outer frame’s width too. One edit will resize both rectangles.'
action:
  label: 'See the Fusion parameter guide'
  href: 'https://help.autodesk.com/cloudhelp/ENU/Fusion-Model/files/SLD-MODIFY-CHANGE-PARAMETERS.htm'
photo: '../../../assets/topics/art/cad/fusion-parameters.webp'
alt: 'A square frame holds a pixel cat and a wider frame holds a train. Both have the same yellow border.'
jump: 'How to link two dimensions'
section: 'Tiny gallery'
summary: 'Imagine a row of little frames on your table at Purdue Hackers’ Hack Night. One friend drew a square pixel cat. Another drew a long train. You want the same amount of frame around both pictures.'
inset:
  label: 'Two widths to try'
  text: 'With a 6 mm border on each side, a 40 mm opening needs a 52 mm frame. The train gets an 80 mm opening and a 92 mm frame.'
next:
  - label: 'Add a pivot to your frame'
    href: '/cad/fusion-joints/'
  - label: 'Choose CAD software with a teammate'
    href: '/vs/fusion-or-solidworks/'
---

### Name the measurements

In the Solid tab, open Modify and choose Change Parameters. Click Add User Parameter. Name it artWidth, set the units to millimeters and enter 40. Add a second parameter called border with a value of 6 mm.

### Connect the rectangles

Use Center Rectangle twice, snapping both centers to the sketch origin. Use [Sketch Dimension](https://help.autodesk.com/cloudhelp/ENU/Fusion-Sketch/files/SKT-CREATE-DIMENSIONS.htm) on the inner rectangle’s horizontal edge and type artWidth. For the outer width, enter artWidth + border + border. Use 40 mm for the opening height and 40 mm + border + border for the outside height.

### Swap in the train

Finish the sketch and change artWidth to 80 mm in Change Parameters. Check the short ends of the frame. If the border changed, edit the sketch. Double-click the outer width and check that its expression still includes artWidth.
