---
question: 'How do I mate a wheel to an axle in SOLIDWORKS so it spins without sliding?'
title: 'Let a wheel spin in SOLIDWORKS | Purdue Hackers'
description: 'Pair a concentric mate with a coincident mate in SOLIDWORKS. Try two drags to check that your wheel turns and stays put on its axle.'
heading:
  - 'Let the'
  - 'wheel spin'
lead: 'Line up the wheel and axle with a concentric mate. A coincident mate between the hub and the axle’s shoulder stops the wheel from sliding along it.'
action:
  label: 'Try the spin test'
  href: '#example'
photo: '../../../assets/topics/art/cad/solidworks-mates.webp'
alt: 'A wheel with a yellow rim stripe lines up with a shouldered axle. A curved arrow shows the wheel turning.'
jump: 'Which faces do I pick?'
section: 'Two drags'
summary: 'Hand your laptop to someone at Hack Night. Ask them to turn the wheel in your assembly, then try to pull it off the axle. Here’s what we’d look for.'
inset:
  label: 'Watch the rim'
  text: 'Hold the right mouse button and drag the wheel so the stripe travels from twelve to three o’clock. Now drag the hub along the axle. The gap at the shoulder should stay at 0 mm.'
next:
  - label: 'Check a wheel for interference'
    href: '/cad/solidworks-interference/'
  - label: 'Try a revolute joint in Fusion'
    href: '/cad/fusion-joints/'
---

### Keep the axle still

Start with two separate parts and no mates. Look for `(f)` beside the axle in the assembly tree. If it’s missing, right-click the axle and choose **Fix**. If the wheel has an `(f)`, right-click it and choose **Float**.

### Line up the cylinders

Click **Mate**. Pick the curved wall inside the wheel’s center hole and the curved outside of the axle. Choose **Concentric**, clear **Lock rotation** and accept the mate. The wheel can still turn and slide.

### Stop the slide

Where the axle gets wider, you’ll see a flat ring. Mate that ring to the flat end of the hub facing it with **Coincident**. Close **Mate** and try both drags. The `(-)` beside the wheel is intentional. We’ve left it one degree of freedom so it can spin about the axle.
