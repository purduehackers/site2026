---
question: 'How do I make two symmetric counterbores with Hole Wizard in SOLIDWORKS?'
title: 'Place two counterbores in SOLIDWORKS | Purdue Hackers'
description: 'Put two screw heads below the face of a plate with Hole Wizard. Center the pair with a symmetric relation and inspect both seats in Section View.'
heading:
  - 'A pair of'
  - 'counterbores'
lead: 'Use one SOLIDWORKS Hole Wizard feature for both counterbores. Give the two points a Symmetric relation so a single spacing dimension keeps them centered.'
action:
  label: 'Check the hole spacing'
  href: '#example'
photo: '../../../assets/topics/art/cad/solidworks-hole-wizard.webp'
alt: 'A plate section showing two stepped counterbores, with a socket head screw aligned over one opening.'
jump: 'How to center both holes'
section: 'Slide the lid'
summary: 'Building a game at Hack Night? If its battery cover slides over a mounting plate, a screw head sticking up can catch the lid. A counterbore gives the head a flat seat below the surface.'
inset:
  label: 'An 80 mm plate'
  text: 'Set the centers 50 mm apart. Each center sits 15 mm from its nearest end. Change the spacing to 60 mm and both end distances should shrink to 10 mm.'
next:
  - label: 'Measure mounting hole spacing'
    href: '/makerspace/hole-spacing/'
  - label: 'Choose a through bolt length'
    href: '/makerspace/bolt-length/'
---

### Pick the screw

Start with an 80 × 30 mm rectangle centered on the **Top Plane** origin, long edges horizontal. Extrude it 10 mm. Select the top face and click **Hole Wizard**. On **Type**, choose **Counterbore**, **ANSI Metric**, an M4 socket head cap screw and **Through All**.

### Place the pair

On **Positions**, drop one point on each side of center, away from snap lines. Draw a centerline between the midpoints of the long edges. Ctrl-select the line and both points, then add **Symmetric**. Use **Smart Dimension** to set 50 mm between points and 15 mm from one point to a long edge. Accept the feature.

### Look through both centers

Choose **Section View** on the Heads-up View toolbar and select **Front Plane** at zero offset. Look for two wide recesses on top, each with a flat ledge and a narrow hole through the bottom. Compare the recess depth with your screw head height.
