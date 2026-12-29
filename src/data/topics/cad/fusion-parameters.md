---
question: 'How do I resize a frame in Autodesk Fusion without changing the border width?'
title: 'Resize a design with Fusion parameters | Purdue Hackers'
description: 'Make a picture frame in Autodesk Fusion that fits different sizes of pixel art. Set the opening width once and keep the same border on every frame.'
heading:
  - 'Fusion'
  - 'parameters'
lead: 'Give the opening width and border their own user parameters in Fusion. Set the frame’s outside width to the opening width plus twice the border.'
action:
  label: 'See the Fusion parameter guide'
  href: 'https://help.autodesk.com/cloudhelp/ENU/Fusion-Model/files/SLD-MODIFY-CHANGE-PARAMETERS.htm'
photo: '../../../assets/topics/art/cad/fusion-parameters.webp'
alt: 'A square frame holds a pixel cat and a wider frame holds a train. Both have the same yellow border.'
jump: 'How to link two dimensions'
section: 'Tiny gallery'
summary: 'Frame a square pixel cat and a long train side by side. Give both pictures a height of 40 mm and a border of 6 mm. Only the width of the opening changes.'
inset:
  label: 'Two widths to try'
  text: 'Start with a 40 mm opening for the cat. The frame should be 52 mm wide. Switch to an 80 mm opening for the train and check for a 92 mm frame.'
next:
  - label: 'Add a pivot to your frame'
    href: '/cad/fusion-joints/'
  - label: 'Choose CAD software with a teammate'
    href: '/vs/fusion-or-solidworks/'
---

### Name the measurements

In **Solid → Modify → Change Parameters**, click **Add User Parameter**. Name it `artWidth`, choose millimeters and enter `40` under **Expression**. Add a second parameter called `border` with a value of `6 mm`.

### Connect the rectangles

Start a sketch. Use **Create → Rectangle → Center Rectangle** twice, snapping both centers to the origin. With [Sketch Dimension](https://help.autodesk.com/cloudhelp/ENU/Fusion-Sketch/files/SKT-CREATE-DIMENSIONS.htm), click the inner rectangle’s horizontal edge and enter `artWidth`. Set its height to `40 mm`.

Give the outer rectangle a width of `artWidth + 2 * border` and a height of `40 mm + 2 * border`.

### Swap in the train

Finish the sketch. In **Change Parameters**, set `artWidth` to `80 mm`. The frame should get wider and stay 52 mm tall. If one end has more border than the other, check that both rectangle centers still sit on the origin.
