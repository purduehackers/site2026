---
question: 'How do I check whether a revolute joint can turn 180° in Autodesk Fusion?'
title: 'Test a revolute joint in Autodesk Fusion | Purdue Hackers'
description: 'Build a flipping desk sign in Fusion. Pick its pivot, give it half a turn and use a contact set to see where the panel catches on the base.'
heading:
  - 'Revolute joints'
  - 'in Fusion'
lead: 'Give the sign’s revolute joint a range of 0° to 180° in Fusion. Add a contact set for the panel and stand, then drive the joint to see where the panel catches.'
action:
  label: 'See how contact sets work'
  href: 'https://help.autodesk.com/cloudhelp/ENU/Fusion-Assemble/files/ASM-CONTACT-SETS.htm'
photo: '../../../assets/topics/art/cad/fusion-joints.webp'
alt: 'A tabletop sign tilts on a horizontal axle between two uprights.'
jump: 'How to test half a turn'
section: 'Flip side'
summary: 'Flip a desk sign from “Come play” to “Back soon” around a horizontal axle. Write the second message upside down on the back so it reads the right way up after the flip.'
inset:
  label: 'Check it on paper'
  text: 'Put the axle 20 mm above the bottom of a panel 60 mm tall. The top edge swings through a 40 mm radius. If the axle sits 35 mm above the base, you’re 5 mm short.'
next:
  - label: 'Print a hinge that pivots'
    href: '/3d-printing/moving-parts/'
  - label: 'Test the axle’s printed clearance'
    href: '/3d-printing/fit-test/'
---

### Put the joint on the axle

Start with the panel upright and the stand fixed in place. They need to be separate components. In **Solid → Assemble → [As-Built Joint](https://help.autodesk.com/cloudhelp/ENU/Fusion-Assemble/files/ASM-CREATE-AS-BUILT-JOINT.htm)**, select both. Set **Motion Type** to **Revolute** and snap the joint origin to the center of the axle’s circular end.

### Set the half turn

In **Degrees of Freedom**, pick the axis that runs along the axle. Expand **Motion Limits**, set **Minimum** to 0° and **Maximum** to 180°. Use **Animate All Motion** to check the direction, then click **OK**.

### Check for contact

Under **Assemble**, choose **Enable Contact Sets**, then **New Contact Set**. Select the panel and stand and click **OK**. Right-click the joint in the browser and choose **Drive Joints**. Move slowly through the turn.

If the top edge hits the base, try raising the axle from 35 to 42 mm. Run the same check again and watch the gap as the sign turns upright.
