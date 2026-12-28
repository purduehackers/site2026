---
question: 'How do I test the range of a revolute joint in Autodesk Fusion at Purdue?'
title: 'Test a revolute joint in Autodesk Fusion | Purdue Hackers'
description: 'Build a flipping desk sign in Fusion. Pick its pivot, give it half a turn and use a contact set to see where the panel catches on the base.'
heading:
  - 'Revolute joints'
  - 'in Fusion'
lead: 'Use a revolute joint to let a sign spin around its axle in Fusion. Set the angle you want, then add a contact set to see whether the stand gets in the way.'
action:
  label: 'See how contact sets work'
  href: 'https://help.autodesk.com/cloudhelp/ENU/Fusion-Assemble/files/ASM-CONTACT-SETS.htm'
photo: '../../../assets/topics/art/cad/fusion-joints.webp'
alt: 'A tabletop sign tilts on a horizontal axle between two uprights.'
jump: 'How to test half a turn'
section: 'Flip side'
summary: 'At Purdue Hackers, we love a demo you can try from across the table. Make a sign that flips from “Come play” to “Back soon.” Put the words on the back upside down so they read correctly after the flip.'
inset:
  label: 'Check it on paper'
  text: 'Place the axle 20 mm above the bottom of a 60 mm panel. The top edge swings through a 40 mm radius. If the axle sits 35 mm above the base, you’re 5 mm short.'
next:
  - label: 'Print a hinge that pivots'
    href: '/3d-printing/moving-parts/'
  - label: 'Test the axle’s printed clearance'
    href: '/3d-printing/fit-test/'
---

### Put the joint on the axle

Start with the panel and stand already lined up as separate components. Under Assemble, pick [As-Built Joint](https://help.autodesk.com/cloudhelp/ENU/Fusion-Assemble/files/ASM-CREATE-AS-BUILT-JOINT.htm). Select both components, choose Revolute and snap the joint origin to the center of the axle’s circular end.

### Watch the first turn

Choose the rotation axis that runs along the axle. In Motion Limits, set Minimum to 0 degrees and Maximum to 180 degrees. Preview the motion to check the direction, then click OK.

### Check for contact

Under Assemble, choose Enable Contact Sets, then New Contact Set. Select the panel and stand and click OK. Right-click the joint in the browser and choose Drive Joints. Move slowly through the turn. If the long edge catches, raise the pivot or move it closer to the panel’s center and try again.
