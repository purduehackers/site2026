---
question: 'How do I make an adjustable circular pattern of holes in Autodesk Fusion for a Lightning Time dial?'
title: 'Make a circular hole pattern in Fusion | Purdue Hackers'
description: 'Cut one hole in a clock face and let Fusion space the others. Change a single number to turn a 12-hour dial into a 16-bolt Lightning Time clock.'
heading:
  - 'One hole'
  - 'sixteen times'
lead: 'Cut one hole at the top of the dial. In Fusion’s Circular Pattern, select the cut in the timeline and use the dial’s outside edge as the axis.'
action:
  label: 'Check the spacing'
  href: '#example'
photo: '../../../assets/topics/art/cad/fusion-pattern.webp'
alt: 'A knurled dial has sixteen holes around its rim. A yellow arc marks the angle from the highlighted hole to its neighbor.'
jump: 'Turn a cut into a ring of holes'
section: 'One turn'
summary: 'At Purdue Hackers, we split the day into 16 bolts of Lightning Time. Put midnight at the top of the dial. Eight holes clockwise, noon should land at the bottom.'
inset:
  label: 'Between two holes'
  text: 'A full turn is 360°. Divide by 16 to get 22.5° between neighboring holes. On a 12-hour dial the same calculation gives you 30°.'
next:
  - label: 'Read the Lightning Time clock'
    href: '/lightning-time/read-the-clock/'
  - label: 'Set limits on a rotating joint'
    href: '/cad/fusion-joints/'
---

### Cut the first hole

On the face of a 70 mm disk, sketch a 5 mm circle with its center 27 mm straight above the disk center. Finish the sketch. Use **Extrude** toward the disk, choose **Cut** and set **Extent Type** to **All**.

### Name the count

In **Solid → Modify → Change Parameters**, click **Add User Parameter**. Name it `dialCount`, choose **No unit** and enter `12` for the expression. Click **OK** and close the dialog.

### Switch clocks

Open **Create → Pattern → Circular Pattern**. Choose **Features**, select the cut and pick the outside rim for **Axis**. Set **Distribution** to **Full** and **Quantity** to `dialCount`. You should see 12 holes including the original. Click **OK**. For [Lightning Time](https://blog.purduehackers.com/posts/lightning-time), change `dialCount` to `16` in **Change Parameters** and count four spaces per quarter turn.
